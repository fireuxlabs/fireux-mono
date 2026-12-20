<template>
  <div>
    <LayoutsDefaultHeader />
    <DocsReading :navigation="navigation">
      <slot />
    </DocsReading>
    <UFooter />
  </div>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const router = useRouter()
const navigation: NavigationMenuItem[] = [
  { label: 'Home', to: '/', exact: true },
  { label: 'Documentation', to: '/docs', exact: true },
]

if (router.hasRoute('docs-components')) {
  navigation.push({ label: 'Components', to: '/docs/components', exact: true })
}
if (router.hasRoute('docs-components-item')) {
  navigation.push({ label: 'Item', to: '/docs/components/item' })
}
if (router.hasRoute('docs-components-misebox-item')) {
  navigation.push({ label: 'Misebox Item', to: '/docs/components/misebox-item' })
}
for (const label of ['Kitchen', 'Menu']) {
  const name = label.toLowerCase()
  if (!router.hasRoute(`docs-components-${name}`)) continue
  const to = `/docs/components/${name}`
  navigation.push({
    label,
    to,
    defaultOpen: true,
    children: router.hasRoute(`docs-components-${name}-item`)
      ? [{ label: `${label}Item`, to: `${to}/item` }]
      : undefined,
  })
}
navigation.push({ label: 'Layouts', to: '/docs/components/layouts' })
</script>
