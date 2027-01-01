<!-- packages/extensions/fireux-kitchens/entities/Item/components/Workspace/InFocus.vue -->
<template>
  <article class="focus">
    <UAvatar :src="item.image" :alt="item.name" class="artwork" aria-hidden="true" />
    <div class="identity">
      <h3 aria-live="polite">{{ item.name }}</h3>
      <USwitch v-if="update" :model-value="item.available" :loading="saving" :disabled="saving"
        description="Turning this off marks the item sold out on every menu that uses it."
        aria-label="Available" @update:model-value="changeAvailability">
        <template #label><KitchenItemPill :item="item" facts-only /></template>
      </USwitch>
      <KitchenItemPill v-else :item="item" facts-only />
    </div>
    <p v-if="item.description">{{ item.description }}</p>
    <UAlert v-if="failed" color="error" title="Could not update availability. Try again." />
    <UButton v-if="to" :to="to" :prefetch="false" block size="xl" color="neutral" label="Open item" trailing-icon="i-lucide-arrow-up-right" />
  </article>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import type { ItemRead } from '../../shared/item.model'

const props = defineProps<{
  item: ItemRead
  to?: RouteLocationRaw
  update?: ReturnType<typeof useItem>['update']
}>()

const saving = ref(false)
const failed = ref(false)
const request = new AbortController()
onScopeDispose(() => request.abort())

async function changeAvailability(available: boolean) {
  if (!props.update || saving.value || available === props.item.available) return
  saving.value = true
  failed.value = false
  try {
    await props.update(props.item.id, { available }, request.signal)
  } catch {
    failed.value = !request.signal.aborted
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.focus {
  display: grid;
  gap: 1rem;
  overflow-wrap: anywhere;
}
.artwork {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 5;
  border-radius: calc(3 * var(--ui-radius));
  overflow: hidden;
  font-size: var(--text-3xl);
}
.artwork:not(:has(img)) { aspect-ratio: 3 / 1; background: var(--ui-bg-muted); }
.identity { min-width: 0; align-self: center; }
h3 { color: var(--ui-text-highlighted); font-weight: 600; font-size: var(--text-xl); line-height: 1.25; margin-bottom: .5rem; }
p { color: var(--ui-text-toned); white-space: pre-line; }
aside .focus {
  padding: 1rem;
  border: 1px solid var(--ui-border);
  border-radius: calc(3 * var(--ui-radius));
  background: var(--ui-bg);
  overflow: clip;
}
aside .artwork { margin: -1rem -1rem 0; width: calc(100% + 2rem); border-radius: 0; }
[role="dialog"] .focus { grid-template-columns: min(32%, 8rem) minmax(0, 1fr); }
[role="dialog"] .artwork { aspect-ratio: 4 / 5; }
[role="dialog"] .focus > :nth-child(n+3) { grid-column: 1 / -1; }
</style>
