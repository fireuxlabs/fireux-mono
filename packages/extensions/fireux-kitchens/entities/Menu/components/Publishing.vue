<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Publishing.vue -->
<template>
  <UPopover v-model:open="open">
    <UButton size="xl" color="neutral" :label="menu.published ? 'Live Menu' : 'Publish'" trailing-icon="i-lucide-chevron-down" />
    <template #content>
      <div class="publishing">
        <template v-if="menu.published">
          <strong>{{ menu.name }} · Published</strong>
          <p>Customers see saved changes when they open this link.</p>
          <UButton :to="url" target="_blank" label="Open public Menu" trailing-icon="i-lucide-arrow-up-right" color="neutral" />
          <UButton label="Copy link" icon="i-lucide-link" variant="outline" color="neutral" @click="copy" />
          <UButton label="Withdraw Menu" color="error" variant="ghost" :disabled="busy" @click="publish('withdraw')" />
        </template>
        <template v-else>
          <strong>Publish {{ menu.name }}?</strong>
          <p>Anyone with the link will see the saved Menu, including future edits.</p>
          <p v-if="dirty || busy">{{ busy ? 'Saving changes…' : 'Save or discard your changes first.' }}</p>
          <UButton v-else-if="user?.isAnonymous" to="/account" label="Sign in to publish" />
          <template v-else>
            <p v-if="!menu.items.length">Add an Item before publishing.</p>
            <UButton label="Publish Menu" color="neutral" :disabled="!user || blocked || !menu.items.length" @click="publish('publish')" />
          </template>
        </template>
      </div>
    </template>
  </UPopover>
</template>

<script setup lang="ts">
import type { MenuCommand } from '../shared/menu.command'
import type { Menu } from '../shared/menu.model'

const props = defineProps<{
  menu: Menu & { id: string }
  busy: boolean
  dirty: boolean
  blocked: boolean
  save: (command: MenuCommand) => Promise<boolean>
}>()
const { user } = useAuth()
const { kitchenId } = useKitchenWorkspace()
const open = ref(false)
const toast = useToast()
const url = computed(() => `/menu/${encodeURIComponent(kitchenId.value ?? '')}/${encodeURIComponent(props.menu.id)}`)

async function publish(action: 'publish' | 'withdraw') {
  if (await props.save({ action })) open.value = false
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
.publishing strong { overflow-wrap: anywhere; }
.publishing { display: grid; gap: .75rem; padding: 1rem; width: min(18rem, 86vw); }
.publishing p { font-size: .9rem; color: var(--ui-text-muted); }
</style>
