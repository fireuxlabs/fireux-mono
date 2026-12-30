<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/Workspace/MenuSettings.vue -->
<template>
  <UModal title="Venue settings" :dismissible="false" :close="false">
    <UButton label="Venue settings" color="neutral" variant="outline" />
    <template #body="{ close }">
      <form class="workspace-form" @submit.prevent="save(close)">
        <UFormField label="Venue name" description="Shown on all your Menus.">
          <UInput v-model="name" required maxlength="80" class="w-full" />
        </UFormField>
        <USwitch v-model="visible" :disabled="user?.isAnonymous && !kitchen?.identity?.visible"
          label="List published Menus" description="Show all published Menus in the public directory. Sign in to enable listing." />
        <USwitch v-model="translation" label="Translation preference"
          description="Saved for all your Menus. Translation is not available yet." />
        <UAlert v-if="failed" color="error" title="Could not save. Please try again." />
        <div class="workspace-actions">
          <UButton type="submit" label="Save settings" :loading="busy" :disabled="!name.trim() || !Object.keys(changes).length" />
          <UButton label="Cancel" variant="ghost" :disabled="busy" @click="reset(); close()" />
        </div>
      </form>
    </template>
  </UModal>
</template>

<script setup lang="ts">
const { user } = useAuth()
const { kitchen, update } = useKitchenWorkspace()
const name = ref('')
const visible = ref(false)
const translation = ref(false)
const failed = ref(false)
const busy = ref(false)
const controller = new AbortController()
onScopeDispose(() => controller.abort())
function reset() {
  failed.value = false
  name.value = kitchen.value?.name ?? ''
  visible.value = !!kitchen.value?.identity?.visible
  translation.value = !!kitchen.value?.menus?.settings.translation
}
watch(kitchen, reset, { immediate: true })
const changes = computed(() => ({
  ...(name.value.trim() !== kitchen.value?.name && { name: name.value.trim() }),
  ...(visible.value !== kitchen.value?.identity?.visible && { identity: { visible: visible.value } }),
  ...(translation.value !== kitchen.value?.menus?.settings.translation && { menus: { settings: { translation: translation.value } } }),
}))
async function save(close: () => void) {
  if (busy.value) return
  busy.value = true
  try {
    if (await update(changes.value, controller.signal)) close()
  } catch {
    failed.value = true
  } finally {
    busy.value = false
  }
}
</script>
