export const clientLogo = {
  name: 'clientLogo',
  title: 'Client Logo',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string', validation: (Rule: any) => Rule.required() },
    { name: 'logo', title: 'Logo', type: 'image' },
    { name: 'website', title: 'Website', type: 'url' },
    { name: 'order', title: 'Order', type: 'number' },
    { name: 'visible', title: 'Visible', type: 'boolean', initialValue: true },
  ],
}
