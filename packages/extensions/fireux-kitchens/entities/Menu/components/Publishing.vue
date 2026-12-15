<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Publishing.vue -->
<template>
  <UPopover v-model:open="open">
    <UButton color="neutral" :label="menu.public_menu_enabled ? 'Live Menu' : 'Publish'" trailing-icon="i-lucide-chevron-down" />
    <template #content>
      <div class="publishing">
        <template v-if="menu.public_menu_enabled">
          <strong>Published</strong>
          <p>Customers see saved changes when they open this link.</p>
          <UButton :to="url" target="_blank" label="Open public Menu" trailing-icon="i-lucide-arrow-up-right" color="neutral" />
          <UButton label="Copy link" icon="i-lucide-link" variant="outline" color="neutral" @click="copy" />
          <UButton label="Withdraw Menu" color="error" variant="ghost" :disabled="busy" @click="publish(false)" />
        </template>
        <template v-else>
          <strong>Publish this Menu?</strong>
          <p>Anyone with the link will see the saved Menu, including future edits.</p>
          <UButton v-if="user?.isAnonymous" to="/account" label="Sign in to publish" />
          <template v-else>
            <p v-if="dirty">Save or discard your changes first.</p>
            <p v-else-if="!menu.items.length">Add an Item before publishing.</p>
            <UButton label="Publish Menu" color="neutral" :disabled="busy || dirty || !ready || !menu.items.length" @click="publish(true)" />
          </template>
        </template>
      </div>
    </template>
  </UPopover>
</template>

<script setup lang="ts">
import type { Menu, MenuChanges } from '../shared/menu.model'

const props = defineProps<{
  menu: Menu & { id: string }
  busy: boolean
  dirty: boolean
  ready: boolean
  save: (changes: MenuChanges) => Promise<boolean>
}>()
const { auth: { user }, kitchenId } = useKitchenWorkspace()
const open = ref(false)
const toast = useToast()
const url = computed(() => `/menu/${encodeURIComponent(kitchenId.value ?? '')}/${encodeURIComponent(props.menu.id)}`)

async function publish(enabled: boolean) {
  if (await props.save({ action: enabled ? 'publish' : 'withdraw' })) open.value = false
}

async function copy() {
  try {
    await navigator.clipboard.writeText(new URL(url.value, window.location.origin).href)
    toast.add({ title: 'Menu link copied' })
  } catch {
    toast.add({ title: 'Open the public Menu and copy its address.', color: 'error' })
  }
}
</script>

<style scoped>
.publishing { display: grid; gap: .75rem; padding: 1rem; width: min(18rem, 86vw); }
.publishing p { font-size: .9rem; color: var(--ui-text-muted); }
</style>
