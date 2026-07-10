param(
  [string]$Url = "https://squabblingly-tonnish-georgianne.ngrok-free.dev/",
  [string]$OutDir = "extracted-page"
)

$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Web

$root = (Resolve-Path ".").Path
$outPath = Join-Path $root $OutDir
$assetsPath = Join-Path $outPath "images"
New-Item -ItemType Directory -Force -Path $assetsPath | Out-Null

$headers = @{ "ngrok-skip-browser-warning" = "true" }

function Get-TextUtf8($targetUrl) {
  $resp = Invoke-WebRequest -Uri $targetUrl -Headers $headers -UseBasicParsing
  $stream = $resp.RawContentStream
  $stream.Position = 0
  $reader = [System.IO.StreamReader]::new($stream, [System.Text.Encoding]::UTF8, $true)
  return $reader.ReadToEnd()
}

function Resolve-Url($baseUrl, $value) {
  if ([string]::IsNullOrWhiteSpace($value)) { return $null }
  try {
    return ([System.Uri]::new([System.Uri]::new($baseUrl), $value)).AbsoluteUri
  } catch {
    return $value
  }
}

function Clean-Text($value) {
  if ($null -eq $value) { return "" }
  $decoded = [System.Web.HttpUtility]::HtmlDecode($value)
  $decoded = $decoded -replace "\s+", " "
  return $decoded.Trim()
}

$html = Get-TextUtf8 $Url
Set-Content -LiteralPath (Join-Path $outPath "source.html") -Value $html -Encoding UTF8

$withoutScripts = [regex]::Replace($html, "<script[\s\S]*?</script>", " ", "IgnoreCase")
$withoutStyles = [regex]::Replace($withoutScripts, "<style[\s\S]*?</style>", " ", "IgnoreCase")
$visibleText = [regex]::Replace($withoutStyles, "<[^>]+>", " ")
$visibleText = Clean-Text $visibleText
Set-Content -LiteralPath (Join-Path $outPath "visible-text.txt") -Value $visibleText -Encoding UTF8

$meta = @()
foreach ($m in [regex]::Matches($html, "<meta\b[^>]*>", "IgnoreCase")) {
  $tag = $m.Value
  $name = ([regex]::Match($tag, "\b(?:name|property)=['""]([^'""]+)['""]", "IgnoreCase")).Groups[1].Value
  $content = ([regex]::Match($tag, "\bcontent=['""]([^'""]*)['""]", "IgnoreCase")).Groups[1].Value
  if ($name -or $content) {
    $meta += [pscustomobject]@{
      name = Clean-Text $name
      content = Clean-Text $content
    }
  }
}

$links = @()
foreach ($m in [regex]::Matches($html, "<a\b[^>]*href=['""]([^'""]+)['""][^>]*>([\s\S]*?)</a>", "IgnoreCase")) {
  $href = $m.Groups[1].Value
  $inner = $m.Groups[2].Value
  $text = Clean-Text ([regex]::Replace($inner, "<[^>]+>", " "))
  $links += [pscustomobject]@{
    text = $text
    href = Resolve-Url $Url $href
  }
}

$images = @()
$imageUrls = [System.Collections.Generic.List[string]]::new()

foreach ($m in [regex]::Matches($html, "<img\b[^>]*>", "IgnoreCase")) {
  $tag = $m.Value
  $src = ([regex]::Match($tag, "\bsrc=['""]([^'""]+)['""]", "IgnoreCase")).Groups[1].Value
  $alt = ([regex]::Match($tag, "\balt=['""]([^'""]*)['""]", "IgnoreCase")).Groups[1].Value
  $absolute = Resolve-Url $Url $src
  if ($absolute) {
    $imageUrls.Add($absolute)
    $images += [pscustomobject]@{
      source = $src
      url = $absolute
      alt = Clean-Text $alt
      downloaded_as = $null
    }
  }
}

foreach ($m in [regex]::Matches($html, "<meta\b[^>]*(?:property|name)=['""](?:og:image|twitter:image)['""][^>]*>", "IgnoreCase")) {
  $content = ([regex]::Match($m.Value, "\bcontent=['""]([^'""]+)['""]", "IgnoreCase")).Groups[1].Value
  $absolute = Resolve-Url $Url $content
  if ($absolute -and -not $imageUrls.Contains($absolute)) {
    $imageUrls.Add($absolute)
    $images += [pscustomobject]@{
      source = $content
      url = $absolute
      alt = "social preview image"
      downloaded_as = $null
    }
  }
}

$seen = @{}
for ($i = 0; $i -lt $images.Count; $i++) {
  $img = $images[$i]
  if ($seen.ContainsKey($img.url)) { continue }
  $seen[$img.url] = $true
  try {
    $uri = [System.Uri]::new($img.url)
    $name = [System.IO.Path]::GetFileName($uri.LocalPath)
    if ([string]::IsNullOrWhiteSpace($name)) { $name = "image-$($i + 1).bin" }
    $safeName = "{0:D2}-{1}" -f ($i + 1), ($name -replace '[^\w.\-]+', '_')
    $dest = Join-Path $assetsPath $safeName
    Invoke-WebRequest -Uri $img.url -Headers $headers -OutFile $dest -UseBasicParsing
    $img.downloaded_as = "images/$safeName"
  } catch {
    $img.downloaded_as = "ERROR: $($_.Exception.Message)"
  }
}

$forms = @()
foreach ($m in [regex]::Matches($html, "<(?:input|textarea|button)\b[^>]*>", "IgnoreCase")) {
  $tag = $m.Value
  $forms += [pscustomobject]@{
    tag = ([regex]::Match($tag, "^<(\w+)", "IgnoreCase")).Groups[1].Value.ToLowerInvariant()
    type = ([regex]::Match($tag, "\btype=['""]([^'""]+)['""]", "IgnoreCase")).Groups[1].Value
    placeholder = Clean-Text ([regex]::Match($tag, "\bplaceholder=['""]([^'""]*)['""]", "IgnoreCase")).Groups[1].Value
    text = Clean-Text ([regex]::Replace($tag, "<[^>]+>", " "))
  }
}

$data = [pscustomobject]@{
  extracted_from = $Url
  extracted_at = (Get-Date).ToString("s")
  title = Clean-Text ([regex]::Match($html, "<title>([\s\S]*?)</title>", "IgnoreCase")).Groups[1].Value
  meta = $meta
  links = $links
  images = $images
  form_controls = $forms
  visible_text = $visibleText
}

$json = $data | ConvertTo-Json -Depth 8
Set-Content -LiteralPath (Join-Path $outPath "data.json") -Value $json -Encoding UTF8

$markdown = @()
$markdown += "# Extraccion de pagina"
$markdown += ""
$markdown += "- URL: $Url"
$markdown += "- Titulo: $($data.title)"
$markdown += "- Imagenes detectadas: $($images.Count)"
$markdown += "- Enlaces detectados: $($links.Count)"
$markdown += ""
$markdown += "## Imagenes"
foreach ($img in $images) {
  $markdown += "- $($img.url) | alt: $($img.alt) | archivo: $($img.downloaded_as)"
}
$markdown += ""
$markdown += "## Enlaces"
foreach ($link in $links) {
  $markdown += "- $($link.text): $($link.href)"
}
$markdown += ""
$markdown += "## Texto visible"
$markdown += ""
$markdown += $visibleText
Set-Content -LiteralPath (Join-Path $outPath "README.md") -Value ($markdown -join [Environment]::NewLine) -Encoding UTF8

Write-Output "Extraccion completada en: $outPath"
Write-Output "Imagenes detectadas: $($images.Count)"
Write-Output "Enlaces detectados: $($links.Count)"
