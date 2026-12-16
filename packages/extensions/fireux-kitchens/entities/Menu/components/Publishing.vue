<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Publishing.vue -->
<template>
  <UPopover v-model:open="open">
    <button
      v-if="cover" class="badge" type="button"
      :aria-label="name + ' · ' + (published ? 'Published' : 'Draft') + ' · Manage publication'"
    >
      {{ published ? 'Published' : 'Draft' }} <UIcon name="i-lucide-chevron-down" aria-hidden="true" />
    </button>
    <UButton v-else size="xl" color="neutral" :label="published ? 'Live Menu' : 'Publish'" trailing-icon="i-lucide-chevron-down" />
    <template #content>
      <div class="publishing">
        <template v-if="published">
          <strong>{{ name }} · Published</strong>
          <p>Customers see saved changes when they open this link.</p>
          <UButton :to="url" target="_blank" label="Open public Menu" trailing-icon="i-lucide-arrow-up-right" color="neutral" />
          <UButton label="Copy link" icon="i-lucide-link" variant="outline" color="neutral" @click="copy" />
          <UButton label="Withdraw Menu" color="error" variant="ghost" :disabled="busy" @click="publish(false)" />
        </template>
        <template v-else>
          <strong>Publish {{ name }}?</strong>
          <p>Anyone with the link will see the saved Menu, including future edits.</p>
          <p v-if="dirty || busy">{{ busy ? 'Saving changes…' : 'Save or discard your changes first.' }}</p>
          <UButton v-else-if="user?.isAnonymous" to="/account" label="Sign in to publish" />
          <template v-else>
            <p v-if="!count">Add an Item before publishing.</p>
            <UButton label="Publish Menu" color="neutral" :disabled="!user || blocked || !count" @click="publish(true)" />
          </template>
        </template>
      </div>
    </template>
  </UPopover>
</template>

<script setup lang="ts">
const props = defineProps<{
  menuId: string
  name: string
  count: number
  published: boolean
  cover?: boolean
  busy: boolean
  dirty?: boolean
  blocked?: boolean
  change: (action: 'publish' | 'withdraw', signal: AbortSignal) => Promise<void>
}>()
const { auth: { user }, kitchenId } = useKitchenWorkspace()
const open = ref(false)
const toast = useToast()
const url = computed(() => `/menu/${encodeURIComponent(kitchenId.value ?? '')}/${encodeURIComponent(props.menuId)}`)

const request = new AbortController()
onScopeDispose(() => request.abort())

async function publish(enabled: boolean) {
  if (props.busy || (enabled && (props.dirty || props.blocked || !props.count || !user.value || user.value.isAnonymous))) return
  try {
    await props.change(enabled ? 'publish' : 'withdraw', request.signal)
    if (request.signal.aborted) return
    open.value = false
    toast.add({ title: enabled ? 'Menu published' : 'Menu withdrawn' })
  } catch (cause) {
    if (request.signal.aborted) return
    const response = cause as { statusCode?: number; statusMessage?: string }
    toast.add({
      title: response.statusCode === 409 && response.statusMessage || 'Could not change publication. Please try again.',
      color: 'error',
    })
  }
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
.badge {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: .25rem;
  min-height: 2.75rem;
  padding-inline: .6em;
  margin: -.45rem -.5em -.45rem 0;
  border-radius: var(--ui-radius);
  cursor: pointer;
  font-family: var(--font-sans);
}
.badge:is(:hover, :focus-visible, [aria-expanded=true]) {
  background: color-mix(in srgb, currentColor 12%, transparent);
}
.badge:focus-visible { outline: 2px solid currentColor; }
.publishing strong { overflow-wrap: anywhere; }
.publishing { display: grid; gap: .75rem; padding: 1rem; width: min(18rem, 86vw); }
.publishing p { font-size: .9rem; color: var(--ui-text-muted); }
</style>
