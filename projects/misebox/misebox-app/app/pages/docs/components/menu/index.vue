<!-- projects/misebox/misebox-app/app/pages/docs/components/menu/index.vue -->
<template>
  <UPage>
    <UPageHeader title="Menu" description="A Menu organises its MenuItems into sections. Each MenuItem can appear in several sections.">
      <template #links>
        <UButton to="/docs/components/menu/item" label="MenuItem" color="neutral" variant="outline" />
      </template>
    </UPageHeader>
    <UPageBody>
      <DocsSection title="Working index and Menu Studio">
        <p>Select a menu to inspect it, then choose <strong>Open menu</strong>. Preview shows the saved menu while you edit a draft.</p>
        <UPageGrid>
          <UPageCard title="Open Workspace menus" to="/workspace/menus" :prefetch="false"
            description="Uses your selected Kitchen. Editing requires a writable draft." />
          <UPageCard title="Explore the miniature" to="/docs/components/presentation?view=menus" :prefetch="false"
            description="Read-only Menu list and detail for accounts with access to La Tap Berne." />
        </UPageGrid>
      </DocsSection>
      <DocsSection title="Selling prices">
        <UPageGrid>
          <UPageCard v-for="menu in menuPriceStudy" :key="menu.id" :title="menu.name" :description="menu.description" />
        </UPageGrid>
      </DocsSection>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'docs' })

import { menuPriceStudy } from '../../../../dev/itemStudy'

useHead({ title: 'Menu · Misebox Components' })
</script>
