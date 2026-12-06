<!-- packages/extensions/fireux-kitchens/app/Kitchen/records/Service/components/CollectionSetup.vue -->
<template>
  <UCard>
    <template #header>
      <h2>Collection</h2>
    </template>

    <UAlert v-if="readError" color="error" description="Collection settings are unavailable." />
    <UForm v-else-if="data" :state="form" :disabled="saving" @submit="saveSettings">
      <UFormField label="Published Menus" name="menuIds">
        <USelectMenu
          v-model="form.menuIds"
          :items="choices"
          value-key="value"
          multiple
          placeholder="Choose Menus"
        />
      </UFormField>
      <NuxtLink v-if="!choices.length" :to="menusPath">Publish a Menu to enable Collection.</NuxtLink>
      <p v-else-if="hasUnpublishedMenu">Remove unavailable Menus before enabling Collection.</p>
      <p v-if="data.truncated">Showing the first 50 published Menus.</p>
      <UFormField label="Customer entrance" name="enabled">
        <USwitch v-model="form.enabled" label="Enable Collection" />
      </UFormField>

      <UButton type="submit" label="Save Collection" :loading="saving" :disabled="!canSave" />
      <p v-if="saved" role="status">Collection settings saved.</p>
      <UAlert v-if="error" color="error" :description="error" />
    </UForm>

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
const { capabilities } = useKitchenWorkspace(props.id)
const { data, error: readError, save, saving } = capabilities.collectionService()
const form = reactive({ enabled: false, menuIds: [] as string[] })
const error = ref('')
const saved = ref(false)
const publicPath = computed(() => `/collection/${encodeURIComponent(props.id)}`)
const choices = computed(() => data.value?.choices.map(menu => ({
  label: menu.published ? menu.name : `${menu.name} (unavailable)`,
  value: menu.id,
})) ?? [])
const hasSavedPublishedMenu = computed(() => data.value?.choices.some(menu =>
  menu.published && data.value?.settings.menuIds.includes(menu.id),
))
const hasUnpublishedMenu = computed(() => data.value?.choices.some(menu =>
  !menu.published && form.menuIds.includes(menu.id),
))
const canSave = computed(() => !form.enabled || (form.menuIds.length > 0 && !hasUnpublishedMenu.value))

watch(() => data.value?.settings, (settings) => {
  if (settings) {
    form.enabled = settings.enabled
    form.menuIds = [...settings.menuIds]
  }
}, { immediate: true })

async function saveSettings() {
  if (!canSave.value || saving.value) return
  error.value = ''
  saved.value = false
  try {
    saved.value = await save({ enabled: form.enabled, menuIds: [...form.menuIds] }) === true
  } catch (cause) {
    const response = cause as { statusCode?: number; statusMessage?: string }
    error.value = ([400, 409].includes(response.statusCode ?? 0) && response.statusMessage)
      || 'Could not save Collection settings.'
  }
}
</script>
