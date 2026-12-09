<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Service/components/CollectionSetup.vue -->
<template>
  <UCard>
    <template #header>
      <h2>Collection</h2>
    </template>

    <UAlert v-if="readError" color="error" description="Collection settings are unavailable." />
    <template v-else-if="data">
      <UFormField label="Published Menus" name="menuIds">
        <USelectMenu
          :model-value="data.settings.menuIds"
          :items="choices"
          value-key="value"
          multiple
          placeholder="Choose Menus"
          disabled
        />
      </UFormField>
      <NuxtLink v-if="!choices.length" :to="menusPath">View Menus</NuxtLink>
      <p v-if="data.truncated">Showing the first 50 published Menus.</p>
      <UFormField label="Customer entrance" name="enabled">
        <USwitch :model-value="data.settings.enabled" label="Enable Collection" disabled />
      </UFormField>

      <UButton label="Save Collection" disabled />
    </template>

    <UButton
      v-if="data?.settings.enabled && hasSavedPublishedMenu"
      :to="publicPath"
      target="_blank"
      external
      label="Open customer entrance"
      color="neutral"
      variant="outline"
    />
  </UCard>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string; menusPath: string }>()
const { capabilities } = useKitchen({ id: props.id })
const { data, error: readError } = capabilities.collectionService()
const publicPath = computed(() => `/collection/${encodeURIComponent(props.id)}`)
const choices = computed(() => data.value?.choices.map(menu => ({
  label: menu.published ? menu.name : `${menu.name} (unavailable)`,
  value: menu.id,
})) ?? [])
const hasSavedPublishedMenu = computed(() => data.value?.choices.some(menu =>
  menu.published && data.value?.settings.menuIds.includes(menu.id),
))
</script>
