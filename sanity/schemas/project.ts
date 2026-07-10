export const project = {
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: (Rule: any) => Rule.required() },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
    { name: 'summary', title: 'Summary', type: 'text' },
    { name: 'sector', title: 'Sector', type: 'string' },
    { name: 'services', title: 'Services', type: 'array', of: [{ type: 'string' }] },
    { name: 'location', title: 'Location', type: 'string' },
    { name: 'year', title: 'Year', type: 'string' },
    { name: 'scope', title: 'Scope', type: 'string' },
    { name: 'result', title: 'Result', type: 'text' },
    { name: 'featured', title: 'Featured', type: 'boolean', initialValue: false },
    { name: 'seo', title: 'SEO', type: 'seo' },
  ],
}
