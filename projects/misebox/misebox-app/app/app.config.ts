// projects/misebox/misebox-app/app/app.config.ts
export default defineAppConfig({
  app: { name: 'Misebox' },
  parentBrand: {
    name: 'FireUX',
    href: 'https://fireux.app/',
    lightWordmark: 'https://fireux.app/img/app/wordmark-light.png',
    darkWordmark: 'https://fireux.app/img/app/wordmark-dark.png',
  },
  docsNavigation: [
    { label: 'Home', to: '/', exact: true },
    { label: 'Documentation', to: '/docs', exact: true },
    { label: 'Components', to: '/docs/components', exact: true },
    { label: 'Item', to: '/docs/components/item' },
    { label: 'Misebox Item', to: '/docs/components/misebox-item' },
    {
      label: 'Kitchen',
      to: '/docs/components/kitchen',
      defaultOpen: true,
      children: [{ label: 'KitchenItem', to: '/docs/components/kitchen/item' }],
    },
    {
      label: 'Menu',
      to: '/docs/components/menu',
      defaultOpen: true,
      children: [{ label: 'MenuItem', to: '/docs/components/menu/item' }],
    },
    { label: 'Layouts', to: '/docs/components/layouts' },
  ],
  ui: { colors: { primary: 'theme', neutral: 'slate' } },
})
