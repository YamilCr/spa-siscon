# 12. Formularios e Integraciones Comerciales

## Resultado

Se implemento un formulario real de contacto/cotizacion con validacion, endpoint server, estados de UI y preparacion para CRM/analytics.

## Archivos Nuevos

```txt
app/types/contact.ts
app/utils/contactSchema.ts
app/utils/commercialIntegrations.ts
app/components/sections/ContactFormSection.vue
server/api/contact.post.ts
```

## Archivos Actualizados

```txt
app/pages/contacto.vue
app/components/ui/AppButton.vue
nuxt.config.ts
.env.example
```

## Endpoint

```txt
POST /api/contact
```

## Campos

```txt
name
company
email
phone
serviceType
location
timeline
message
website
```

`website` funciona como honeypot anti-spam basico.

## Validacion

La validacion se comparte entre cliente y server usando Zod:

```txt
app/utils/contactSchema.ts
```

## CRM

La integracion queda preparada mediante:

```txt
CRM_WEBHOOK_URL=
```

Si no existe webhook, el endpoint acepta el lead en modo mock y registra informacion minima en consola.

## Analytics

El formulario emite un evento browser:

```txt
siscon:lead-submitted
```

Con:

```txt
submissionId
serviceType
```

Esto permite conectar PostHog, GA4, GTM u otra herramienta en pasos posteriores.

## Estados UI

- Loading: `Enviando...`
- Success: mensaje de confirmacion
- Error general
- Errores por campo
- `aria-invalid`
- `role="status"`
- `role="alert"`

## Verificacion

```txt
npm run build
```

Compila correctamente.

Pruebas manuales:

```txt
POST /api/contact con body invalido -> 422
POST /api/contact con body valido -> 200
```

