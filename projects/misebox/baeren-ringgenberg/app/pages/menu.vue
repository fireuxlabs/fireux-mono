<!-- projects/misebox/baeren-ringgenberg/app/pages/menu.vue -->
<template>
  <UPage>
    <UPageHeader title="Restaurant & Bar" :description="content.brand.address" />
    <UPageBody>
      <UPageCard title="Speisekarte" :description="menu ? 'Die aktuelle Karte auf Misebox ansehen.' : 'Bitte fragen Sie im Restaurant nach der aktuellen Karte.'">
        <template #footer>
          <UButton v-if="menu" :to="menu" external label="Speisekarte öffnen" />
          <UButton :to="phone" :label="content.contacts.restaurant.phone" icon="i-lucide-phone" variant="outline" />
        </template>
      </UPageCard>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import { baerenRinggenbergContent as content } from '../content/site'

definePageMeta({ layout: 'venue', alias: ['/menus', '/menus/food'] })
const menu = publishedMenuLink(useRuntimeConfig().public.menuUrl)
const phone = 'tel:' + content.contacts.restaurant.phone.replace(/\s/g, '')
useSeoMeta({ title: 'Restaurant & Bar | Hotel Bären Ringgenberg' })
</script>
