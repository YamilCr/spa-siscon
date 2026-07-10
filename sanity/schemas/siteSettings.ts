export const siteSettings = {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    { name: 'siteName', title: 'Site name', type: 'string' },
    { name: 'tagline', title: 'Tagline', type: 'string' },
    { name: 'contactEmail', title: 'Contact email', type: 'string' },
    { name: 'phone', title: 'Phone', type: 'string' },
    { name: 'whatsapp', title: 'WhatsApp', type: 'url' },
    { name: 'address', title: 'Address', type: 'string' },
    {
      name: 'mainNavigation',
      title: 'Main navigation',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', title: 'Label', type: 'string' },
            { name: 'href', title: 'Href', type: 'string' },
            { name: 'isPrimary', title: 'Primary CTA', type: 'boolean' },
          ],
        },
      ],
    },
    { name: 'defaultSeo', title: 'Default SEO', type: 'seo' },
  ],
}
