<!-- packages/extensions/fireux-kitchens/entities/Menu/components/OfferingForm.vue -->
<template>
  <div v-if="!save" class="workspace-form">
    <KitchenMenuOffering :row="row" :item="item" :currency="currency" />
    <p>Shown in {{ sections.filter(s => assigned.includes(s.id)).map(s => s.name).join(', ') || 'Unassigned' }}</p>
  </div>
  <UForm v-else class="workspace-form editor" :state="fields" :disabled="saving" @submit="submit">
    <div class="source">
      <UAvatar :src="item?.image" :alt="item?.name" size="2xl" class="record-monogram" aria-hidden="true" />
      <div>
        <strong>{{ item?.name ?? 'Missing catalogue item' }}</strong>
        <p v-if="item?.description">{{ item.description }}</p>
      </div>
    </div>
    <UFormField label="Name on this menu" hint="Optional">
      <UInput v-model="fields.name" class="field" size="lg" color="neutral" :placeholder="item?.name" maxlength="80" />
    </UFormField>
    <template v-if="currency">
      <UFormField v-if="!fields.options.length" label="Selling price" :hint="currency"
        :error="Number.isNaN(amount) ? 'Enter zero or more with up to two decimals.' : undefined">
        <UInput v-model="fields.price" class="field" size="lg" color="neutral" inputmode="decimal" placeholder="Unpriced" />
      </UFormField>
      <fieldset v-for="group in groups" :key="group.key" class="choices" :disabled="saving">
        <legend v-if="fields[group.key].length">
          {{ group.title }} · {{ group.key === 'options' ? 'Total price' : 'Additional price' }} in {{ currency }}
        </legend>
        <div v-for="(choice, index) in fields[group.key]" :key="choice.id" class="choices">
          <div class="choice">
            <UInput v-model="choice.name" placeholder="Name" :aria-label="group.label + ' name'" maxlength="80" required />
            <UInput v-model="choice.price" inputmode="decimal" :placeholder="currency" :aria-label="group.label + ' price'" required />
            <UButton icon="i-lucide-x" :aria-label="'Remove ' + group.label" variant="ghost" color="neutral" @click="fields[group.key].splice(index, 1)" />
          </div>
          <UInput v-if="group.key === 'options'" v-model="choice.description" placeholder="Description (optional)" aria-label="Option description" maxlength="500" />
        </div>
      </fieldset>
      <div class="workspace-actions">
        <UButton v-for="group in groups" :key="group.key" :label="'Add ' + group.label" icon="i-lucide-plus"
          color="neutral" variant="ghost" @click="add(group.key)" />
      </div>
      <p v-if="fields.options.length">Option prices replace the single selling price.</p>
      <p v-if="invalid" role="alert">Check the names and prices before saving.</p>
    </template>
    <p v-else>No Kitchen currency is set. Pricing is unavailable.</p>
    <UFormField v-if="sections.length" label="Show in" help="Leave empty for Unassigned.">
      <UCheckboxGroup v-model="fields.sections" :items="sections.map(s => ({ label: s.name, value: s.id }))" />
    </UFormField>
    <UAlert v-if="failed" color="error" title="Could not save. Check your connection and reload the menu before retrying." />
    <div class="workspace-heading actions">
      <UButton label="Cancel" color="neutral" variant="ghost" size="lg" :disabled="saving" @click="emit('close')" />
      <UButton type="submit" label="Save changes" color="neutral" size="lg" :loading="saving" :disabled="invalid || !dirty" />
    </div>
    <UButton label="Remove from menu" icon="i-lucide-trash-2" color="error" variant="ghost" class="remove" :disabled="saving" @click="remove" />
  </UForm>
</template>

<script setup lang="ts">
import { parsePrice } from '../../Kitchen/shared/price'
import type { ItemRead } from '../../Item/shared/item.model'
import type { MenuComposition } from '../shared/menu.command'
import type { MenuItem, MenuSection } from '../shared/menu.model'

const props = defineProps<{
  row: MenuItem
  item?: ItemRead
  sections: MenuSection[]
  currency?: string
  save?: (command: MenuComposition) => Promise<boolean>
}>()
const emit = defineEmits<{ close: [] }>()
const { id, name = '', price } = props.row
const assigned = props.sections.filter(section => section.menuItemIds.includes(id)).map(section => section.id)
const groups = [
  { key: 'options', title: 'Options', label: 'option' },
  { key: 'extras', title: 'Extras', label: 'extra' },
] as const
type Choice = { id: string; name: string; price: number; description?: string }
function draft(rows: Choice[] = []) {
  return rows.map(row => ({ ...row, price: row.price.toFixed(2) }))
}
const initial = { options: draft(props.row.options), extras: draft(props.row.extras) }
const pricing = { price, options: props.row.options?.map(row => ({ ...row })), extras: props.row.extras?.map(row => ({ ...row })) }
const fields = reactive({
  name, price: price?.toFixed(2) ?? '', sections: [...assigned],
  ...structuredClone(initial),
})
function add(key: 'options' | 'extras') {
  fields[key].push({ id: crypto.randomUUID(), name: '', price: '' })
}
function changedChoices(key: 'options' | 'extras') {
  const rows = fields[key]
  if (JSON.stringify(rows) === JSON.stringify(initial[key])) return {}
  return { [key]: rows.length ? rows.map(({ id, name, price, description }) => ({
    id, name: name.trim(), price: parsePrice(price), ...(description?.trim() && { description: description.trim() }),
  })) : null }
}
const amount = computed(() => parsePrice(fields.price))
const invalid = computed(() => (!fields.options.length && Number.isNaN(amount.value)) ||
  [...fields.options, ...fields.extras].some(row => !row.name.trim() || !Number.isFinite(parsePrice(row.price))))
const saving = ref(false)
const failed = ref(false)
const changes = computed(() => ({
  ...(fields.name.trim() !== name && { name: fields.name.trim() || null }),
  ...changedChoices('options'),
  ...changedChoices('extras'),
  ...(!fields.options.length && amount.value !== (price ?? null) && { price: amount.value }),
  ...((assigned.length !== fields.sections.length || assigned.some(section => !fields.sections.includes(section))) &&
    { sectionIds: fields.sections }),
}))

const dirty = computed(() => !!Object.keys(changes.value).length)
defineExpose({ dirty })

async function apply(command: MenuComposition) {
  if (saving.value || !props.save) return
  saving.value = true
  failed.value = !await props.save(command)
  if (!failed.value) emit('close')
  saving.value = false
}

function submit() {
  if (invalid.value || !Object.keys(changes.value).length) return
  const patch = changes.value
  const commercial = 'price' in patch || 'options' in patch || 'extras' in patch
  return apply({ action: 'editMenuItem', menuItemId: id, changes: patch, ...(commercial && { expected: pricing }) })
}

function remove() {
  if (window.confirm('Remove this offering and its pricing from the Menu? The Kitchen Item will stay.')) {
    void apply({ action: 'remove', menuItemId: id })
  }
}
</script>

<style scoped>
.editor { overflow-wrap: anywhere; }
.source { display: flex; align-items: start; gap: .75rem; }
p { font-size: var(--text-sm); color: var(--ui-text-toned); white-space: pre-line; }
.choices, .choice { display: grid; gap: .5rem; min-width: 0; }
.choices:empty { display: none; }
legend { margin-bottom: .5rem; font-size: var(--text-sm); font-weight: 600; }
.choice { grid-template-columns: minmax(0, 1fr) 5.5rem auto; }
.choice > * { min-width: 0; }
.editor :deep(input:not([type=checkbox])) { min-height: 2.625rem; font-size: 1rem; }
.actions {
  position: sticky;
  bottom: 0;
  background: var(--ui-bg);
  border-top: 1px solid var(--ui-border);
  padding-block: .75rem;
}
[role="dialog"] .editor :deep(:is(input, [role="checkbox"])) { scroll-margin-block-end: 6rem; }
.actions button { min-height: 2.75rem; }
.remove { justify-self: start; }
</style>
