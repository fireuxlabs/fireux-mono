// packages/ecosystem/fireux-misebox/src/runtime/utils/template-one-fixture-projection.ts
import {
  projectTemplateOneKitchen,
  type TemplateOneFlagshipItem,
  type TemplateOneKitchenProjection,
  type TemplateOneKitchenSpecimen,
  type TemplateOneMenuContent,
} from '../models/template-one'

type TemplateOneMediaResolver = (path: string) => string

export const createTemplateOneFixtureProjection = (input: {
  kitchen: TemplateOneKitchenSpecimen
  menu: TemplateOneMenuContent
  flagshipItem: TemplateOneFlagshipItem | null
  media: TemplateOneMediaResolver
  wordmarkSrc?: string
}): TemplateOneKitchenProjection => {
  const { kitchen, media } = input
  if (!kitchen.workspaceProps || !kitchen.appProps)
    throw new Error(`${kitchen.name} is not configured for Template One`)
  const palette = { ...kitchen.workspaceProps.palette, ...kitchen.appProps.palette }
  const isFriiites = kitchen.id === 'friiites'
  const asset = (friiites: string, deanos: string) =>
    media(isFriiites ? friiites : deanos)
  return projectTemplateOneKitchen({
    id: kitchen.id,
    name: kitchen.name,
    placePrimaryColor: kitchen.rootProps.placePrimaryColor,
    wordmarkSrc: input.wordmarkSrc || media('wordmark-dark.png'),
    palette,
    typography: kitchen.appProps.typography,
    flagshipItem: input.flagshipItem,
    hero: kitchen.appProps.sceneOne,
    process: kitchen.appProps.process,
    menu: input.menu,
    ordering: {
      artifacts: [
        {
          src: asset('branding/table-qr-stand.png', 'menu/deanos-classic.jpg'),
          alt: `${kitchen.name} ordering point`,
        },
        {
          src: asset('packaging/carton-empty.webp', 'menu/skin-on-fries.jpg'),
          alt: `${kitchen.name} signature serve`,
        },
        {
          src: asset(
            'branding/takeaway-bag.png',
            'menu/dirty-deanos-fries.jpg'
          ),
          alt: `${kitchen.name} takeaway`,
        },
      ],
      surfaces: [],
    },
    franchise: {
      title: 'Franchise',
      description: `Bring ${kitchen.name} to your community.`,
      actionLabel: 'Franchise enquiries',
      media: [
        {
          src: asset('branding/staff-apron.png', 'menu/hot-honey-chicken.jpg'),
          alt: `${kitchen.name} team`,
        },
        {
          src: asset(
            'branding/storefront-fascia.png',
            'menu/double-trouble.jpg'
          ),
          alt: `${kitchen.name} storefront`,
        },
        {
          src: asset('branding/takeaway-bag.png', 'menu/skin-on-fries.jpg'),
          alt: `${kitchen.name} packaging`,
        },
      ],
    },
    provider: {
      title: 'Powered by Misebox',
      description: `The kitchen system behind ${kitchen.name}.`,
      href: 'https://misebox.app',
      name: 'Misebox',
    },
    footer: {
      origin: `${kitchen.name} · Developed in Switzerland`,
      links: [
        { label: 'Menu', to: '#menu' },
        { label: 'Our method', to: '#method' },
        { label: 'Franchise', to: '#franchise' },
      ],
    },
  })
}
