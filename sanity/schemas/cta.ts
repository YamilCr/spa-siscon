export const cta = {
  name: 'cta',
  title: 'CTA',
  type: 'object',
  fields: [
    { name: 'label', title: 'Label', type: 'string', validation: (Rule: any) => Rule.required() },
    { name: 'href', title: 'Href', type: 'string', validation: (Rule: any) => Rule.required() },
    {
      name: 'variant',
      title: 'Variant',
      type: 'string',
      options: {
        list: ['primary', 'secondary', 'ghost', 'dark'],
      },
      initialValue: 'primary',
    },
  ],
}
