<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Item.vue -->
<template>
  <article tabindex="-1" :id="'item-' + row.id" :class="{ changed: draft }" @keydown.esc="organising = false">
    <ULink v-if="item" class="dish" :title="item.name" :to="'/workspace/items/' + encodeURIComponent(item.id)">
      <div class="photo-frame photo-frame--card"><FirePhoto :src="item.image" /></div>
      <span>
        {{ name }}
        <UBadge v-if="!item.available" label="Sold out" color="warning" variant="subtle" />
        <small v-if="row.extras"> · {{ row.extras.length }} {{ row.extras.length === 1 ? 'extra' : 'extras' }}</small>
      </span>
    </ULink>
    <strong v-else>Unavailable Item</strong>
    <UButton
      v-if="row.options" variant="soft" color="neutral" :disabled="busy"
      :label="optionLabel" :aria-label="'Edit ' + optionLabel + ' for ' + name" @click="open(false)"
    />
    <div v-else-if="currency || row.price !== undefined" class="amount">
      <input
        type="text" inputmode="decimal" autocomplete="off" enterkeyhint="done"
        :aria-label="'Price for ' + name" :aria-invalid="invalid"
        :value="equivalentText ?? draft?.text ?? row.price?.toFixed(2)" placeholder="—" :disabled="busy"
        @focus="($event.target as HTMLInputElement).select()"
        @input="edit(($event.target as HTMLInputElement).value)"
        @blur="equivalentText = undefined"
        @keydown.enter.prevent="submit" @keydown.esc="equivalentText = undefined; draft = undefined"
      >
    </div>
    <UButton
      icon="i-lucide-ellipsis" variant="ghost" color="neutral" :aria-label="'Organise ' + name"
      :aria-expanded="organising" :disabled="busy" @click="organising = !organising"
    />
    <div v-if="draft" class="actions">
      <small v-if="invalid" role="alert">Enter a positive price or zero, with up to two decimals.</small>
      <UButton label="Cancel" color="neutral" variant="ghost" :disabled="busy" @click="draft = undefined" />
      <UButton :label="draft.price === null ? 'Clear price' : 'Save price'" color="neutral" :disabled="busy || invalid" @click="submit" />
    </div>
    <div v-if="organising" class="actions organise">
      <UButton label="Edit MenuItem" icon="i-lucide-pencil" color="neutral" variant="outline" :disabled="busy || !!draft" @click="open(false)" />
      <UButton label="Another MenuItem" icon="i-lucide-plus" color="neutral" variant="ghost" :disabled="busy || !!draft" @click="open(true)" />
      <UFieldGroup>
        <UButton icon="i-lucide-arrow-up" :aria-label="'Move ' + name + ' up'" color="neutral" variant="outline" :disabled="busy || first"
          @click="save({ action: 'move', menuItemId: row.id, sectionId, direction: 'up' })" />
        <UButton icon="i-lucide-arrow-down" :aria-label="'Move ' + name + ' down'" color="neutral" variant="outline" :disabled="busy || last"
          @click="save({ action: 'move', menuItemId: row.id, sectionId, direction: 'down' })" />
      </UFieldGroup>
      <UButton v-if="row.price !== undefined && !draft" label="Clear price" variant="ghost" color="neutral" :disabled="busy" @click="edit(''); organising = false" />
      <UButton label="Remove MenuItem" color="error" variant="ghost" :disabled="busy" @click="save({ action: 'remove', menuItemId: row.id })" />
    </div>
  </article>
</template>

<script setup lang="ts">
import { isPrice, parsePrice } from '../../Kitchen/shared/price'
import type { KitchenItem } from '../../Kitchen/records/Item/shared/item.model'
import type { MenuCommand } from '../shared/menu.command'
import type { MenuItem } from '../shared/menu.model'

export type PriceDraft = { text: string; price: number | null }

const props = defineProps<{
  row: MenuItem
  item?: KitchenItem
  sectionId: string | null
  first: boolean
  last: boolean
  currency?: string
  busy: boolean
  save: (command: MenuCommand) => Promise<boolean>
}>()
const emit = defineEmits<{ edit: [create: boolean] }>()
const draft = defineModel<PriceDraft>()
const equivalentText = ref<string>()
const organising = ref(false)
const name = computed(() => props.row.name ?? props.item?.name ?? props.row.item_id)
const optionLabel = computed(() => {
  const count = props.row.options?.length ?? 0
  return count === 1 ? '1 option' : count + ' options'
})
const invalid = computed(() => draft.value && draft.value.price !== null && (!props.currency || !isPrice(draft.value.price)))

function open(create: boolean) {
  organising.value = false
  emit('edit', create)
}

function edit(text: string) {
  const price = parsePrice(text)
  const unchanged = price === null ? props.row.price === undefined : isPrice(price) && price === props.row.price
  equivalentText.value = unchanged ? text : undefined
  draft.value = unchanged ? undefined : { text, price }
}

async function submit() {
  if (!draft.value || invalid.value || props.busy) return
  if (await props.save({ action: 'price', menuItemId: props.row.id, price: draft.value.price })) draft.value = undefined
}
</script>

<style scoped>
article {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  align-items: center;
  gap: .45rem;
  padding: .55rem 0;
  scroll-margin-block: 10rem 6rem;
  border-top: 1px solid var(--ui-border);
}
.dish {
  display: grid;
  align-items: center;
  grid-template-columns: 4rem minmax(0, 1fr);
  gap: clamp(.55rem, 1.2cqi, 1rem);
  color: var(--ui-text-highlighted);
  font-weight: 550;
  line-height: 1.32;
  overflow-wrap: anywhere;
}
.photo-frame { aspect-ratio: 1.2; border-radius: calc(2 * var(--ui-radius)); }
article:focus { background: var(--ui-bg-elevated); }
.dish:hover span { text-decoration: underline; }
.amount input {
  width: 5.3rem;
  padding: .55rem .6rem;
  border-radius: var(--ui-radius);
  background: var(--ui-bg-muted);
  border: 1px solid transparent;
  text-align: right;
  font-size: 1rem;
  font-variant-numeric: tabular-nums;
  color: var(--ui-text-highlighted);
}
.changed input { border-color: var(--ui-text-toned); }
.amount input:hover { border-color: var(--ui-border-accented); }
.amount input:focus-visible { outline: 2px solid var(--ui-text-highlighted); }
.amount input[aria-invalid=true] { border-color: var(--ui-error); }
.actions {
  display: flex;
  grid-column: 1/-1;
  justify-content: flex-end;
  align-items: center;
  gap: .5rem;
  flex-wrap: wrap;
}
.actions small { color: var(--ui-error); }
.organise { padding: .75rem 0; justify-content: flex-start; }
@container (max-width: 28rem) {
  article { gap: .25rem; }
  .dish { font-size: .9rem; grid-template-columns: 3rem minmax(0, 1fr); }
  .photo-frame { aspect-ratio: 1; }
  .amount input { width: 4.45rem; }
  button, [role=combobox] { min-height: 2.65rem; }
}
</style>
