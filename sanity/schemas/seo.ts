export const seo = {
  name: 'seo',
  title: 'SEO',
  type: 'object',
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'description', title: 'Description', type: 'text' },
    { name: 'canonical', title: 'Canonical URL', type: 'url' },
    { name: 'noIndex', title: 'No index', type: 'boolean', initialValue: false },
  ],
}
