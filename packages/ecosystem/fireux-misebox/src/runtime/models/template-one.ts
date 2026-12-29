// packages/ecosystem/fireux-misebox/src/runtime/models/template-one.ts
// Template inputs are presentation fields only. The publishing App owns availability.
export type WorkspacePalette = Record<'canvas' | 'surface' | 'text' | 'text_muted', string>
export type AppPaletteLayer = Record<'canvas_inverted' | 'ink' | 'accent' | 'accent_contrast', string>
export type AppPalette = WorkspacePalette & AppPaletteLayer
export type AppTypography = { display_family: string; body_family: string }

export type TemplateOneMenuItem = {
  id: string
  name: string
  description: string
  imageUrl: string
  addOns: readonly { label: string }[]
}

/** Misebox Template One preview presentation; not an Entity or App theme. */
type PageStyleFontSource = 'system' | 'google'

type PageStyle = {
  primary_color: string
  secondary_color: string
  background_color_light: string
  background_color_dark: string
  font_color_light: string
  font_color_dark: string
  title_color_light?: string
  title_color_dark?: string
  title_font_source?: PageStyleFontSource
  title_font_family?: string
  font_source?: PageStyleFontSource
  font_family?: string
}

export type TemplateOneKitchenTier = 'root' | 'workspace' | 'app'

type TemplateOneAssetSources = Partial<
  Record<
    | 'logo'
    | 'wordmark'
    | 'wordmarkLight'
    | 'wordmarkDark'
    | 'cover'
    | 'thumbnail'
    | 'favicon'
    | 'pwaIcon192'
    | 'pwaIcon512',
    string
  >
>

export const templateOneOrderingCopy = {
  navigationLabel: 'Ordering',
  eyebrow: 'Five ways to order',
  title: 'Ordering',
  description: 'Choose the service that fits where you are and what you need.',
} as const

export type TemplateOneFlagshipItem = {
  id: string
  name: string
  description: string
  image: string
}

export type TemplateOneSceneOneRequirements = {
  wordmark: boolean
  palette: boolean
  typography: boolean
  flagshipItem: boolean
  pattern: 'approved' | 'unapproved' | 'missing'
}

export type TemplateOneMenuContent = {
  menu?: { description?: string; sections: readonly { items: readonly TemplateOneMenuItem[] }[] }
  makeItYours?: TemplateOneMenuItem | null
  menuHref?: string
  menuActionLabel?: string
}

export type TemplateOneLink = {
  label: string
  to: string
  description?: string
  action?: string
  icon?: string
}

export type TemplateOneMedia = {
  src: string
  alt: string
}

export type TemplateOneKitchenProjection = {
  id: string
  name: string
  placePrimaryColor: string
  wordmarkSrc: string
  palette: AppPalette
  typography: AppTypography
  flagshipItem: TemplateOneFlagshipItem | null
  requirements: TemplateOneSceneOneRequirements
  hero: {
    identityAlignment: 'left' | 'center'
    tagline: readonly string[]
    productCrop?: {
      visibleAspect: number
      scale: number
      offsetX: number
      offsetY: number
    }
  }
  process: NonNullable<TemplateOneKitchenSpecimen['appProps']>['process']
  menu: TemplateOneMenuContent
  ordering: {
    artifacts: readonly TemplateOneMedia[]
    surfaces: readonly TemplateOneLink[]
  }
  franchise: {
    title: string
    description: string
    actionLabel: string
    media: readonly TemplateOneMedia[]
  }
  provider: {
    title: string
    description: string
    href: string
    name: string
  }
  footer: {
    origin: string
    links: readonly TemplateOneLink[]
  }
}

export type TemplateOneKitchenProjectionInput = Omit<
  TemplateOneKitchenProjection,
  'requirements'
> & { requirements?: Partial<TemplateOneSceneOneRequirements> }

export const projectTemplateOneKitchen = (
  input: TemplateOneKitchenProjectionInput
): TemplateOneKitchenProjection => ({
  ...input,
  requirements: {
    wordmark: Boolean(input.wordmarkSrc),
    palette: Boolean(input.palette),
    typography: Boolean(
      input.typography.display_family && input.typography.body_family
    ),
    flagshipItem: Boolean(input.flagshipItem?.image),
    pattern: 'unapproved',
    ...input.requirements,
  },
})

export type TemplateOneKitchenSpecimen = {
  id: 'seehotel-bonigen' | 'pizza-the-action' | 'friiites' | 'deanos'
  name: string
  tier: TemplateOneKitchenTier
  assetSources: TemplateOneAssetSources
  rootProps: {
    placePrimaryColor: string
    wordmarkSrc: string
    tagline: string
    source: string
    kitchenSource?: string
  }
  workspaceProps?: {
    source: string
    pageStyle: Partial<PageStyle>
    palette: WorkspacePalette
    values: readonly string[]
  }
  appProps?: {
    source: string
    template: 'template-one'
    note: string
    palette: AppPaletteLayer
    typography: AppTypography
    kitchenId: string
    appId: string
    patternSrc?: string
    sceneOne: {
      present: 'wordmark'
      identityAlignment: 'left' | 'center'
      tagline: readonly string[]
      productCrop?: {
        visibleAspect: number
        scale: number
        offsetX: number
        offsetY: number
      }
    }
    process: {
      eyebrow: string
      title: string
      description: string
      steps: readonly { title: string; body: string }[]
    }
  }
}
