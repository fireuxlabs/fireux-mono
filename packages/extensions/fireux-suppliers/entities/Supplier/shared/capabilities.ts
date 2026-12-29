// packages/extensions/fireux-suppliers/entities/Supplier/shared/capabilities.ts
// Selected-Supplier capability catalogue; executable tools remain separately owned.
const supplierWorkspace = {
  id: 'supplier',
  name: 'Supplier workspace',
  to: '/workspace/supplier',
} as const

const supplierCapabilityFamilies = {
  catalogue: {
    surfaces: ['catalogue'],
    entries: [],
    tools: ['record'],
    scopes: ['local'],
  },
  ingredients: {
    surfaces: ['catalogue', 'relationship-directory'],
    entries: [],
    tools: ['record'],
    scopes: ['local'],
  },
  items: {
    surfaces: ['catalogue'],
    entries: [],
    tools: ['record'],
    scopes: ['local'],
  },
} as const

const defineSupplierCapability = <
  const T extends {
    id: string
    slug: keyof typeof supplierCapabilityFamilies
    title: string
    description: string
    icon: string
    to: string
  },
>(
  operation: T
) => ({
  ...operation,
  workspace: supplierWorkspace,
  capabilityFamilies: supplierCapabilityFamilies[operation.slug],
})

export const supplierCapabilities = [
  defineSupplierCapability({
    id: 'supplier.catalogue',
    slug: 'catalogue',
    title: 'Catalogue',
    description: 'View the selected supplier catalogue.',
    to: '/workspace/supplier/catalogue',
    icon: 'i-lucide-library',
  }),
  defineSupplierCapability({
    id: 'supplier.ingredients',
    slug: 'ingredients',
    title: 'Ingredients',
    description: 'View ingredients connected to the selected supplier.',
    to: '/workspace/supplier/ingredients',
    icon: 'i-lucide-wheat',
  }),
  defineSupplierCapability({
    id: 'supplier.items',
    slug: 'items',
    title: 'Items',
    description: 'View items connected to the selected supplier.',
    to: '/workspace/supplier/items',
    icon: 'i-lucide-package-open',
  }),
]
