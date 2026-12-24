<!-- packages/extensions/fireux-kitchens/entities/Menu/components/ItemForm.vue -->
<template>
  <UModal open title="Edit offering" :description="item?.name" :dismissible="false" :close="false">
    <template #body>
      <KitchenItemForm v-if="editingItem && item" :item="item" :submit="(values, signal) => update(row.item_id, values, signal)" @close="emit('close')" />
      <UForm v-else class="workspace-form" :state="fields" @submit="submit">
        <UButton v-if="standalone && item" label="Edit Item & availability" color="neutral" variant="outline"
          :disabled="saving || !!Object.keys(changes).length" @click="editingItem = true" />
        <UFormField label="Name on this Menu" hint="Optional">
          <UInput v-model="fields.name" class="field" :placeholder="item?.name" maxlength="80" :disabled="saving" />
        </UFormField>
        <UFormField v-if="!fields.options.length && currency" label="Selling price" :hint="currency"
          :error="Number.isNaN(amount) ? 'Enter zero or more with up to two decimals.' : undefined">
          <UInput v-model="fields.price" class="field" inputmode="decimal" placeholder="Unpriced" :disabled="saving" />
        </UFormField>
        <template v-if="standalone && currency">
          <fieldset v-for="group in groups" :key="group.key" class="grid gap-2 min-w-0" :disabled="saving">
            <legend class="font-medium mb-1">{{ group.title }}</legend>
            <p v-if="group.key === 'options' && fields.options.length" class="text-sm text-muted">Alternatives replace the single selling price.</p>
            <div v-for="(choice, index) in fields[group.key]" :key="choice.id" class="grid gap-2">
              <div class="flex gap-2">
                <UInput v-model="choice.name" class="min-w-0 flex-1" placeholder="Name" :aria-label="group.label + ' name'" maxlength="80" required />
                <UInput v-model="choice.price" class="w-24" inputmode="decimal" :placeholder="currency" :aria-label="group.label + ' price'" required />
                <UButton icon="i-lucide-x" :aria-label="'Remove ' + group.label" variant="ghost" color="neutral" @click="fields[group.key].splice(index, 1)" />
              </div>
              <UInput v-if="group.key === 'options'" v-model="choice.description" placeholder="Description (optional)" aria-label="Alternative description" maxlength="500" />
            </div>
            <UButton :label="'Add ' + group.label" icon="i-lucide-plus" variant="link" class="justify-self-start" @click="add(group.key)" />
          </fieldset>
          <p v-if="invalid" role="alert">Enter a name and a valid price for each choice.</p>
        </template>
        <template v-else>
        <p v-for="option in row.options" :key="option.id">{{ option.name }} · {{ formatPrice(option.price, currency, 'de-CH') }}</p>
        <p v-for="extra in row.extras" :key="extra.id">{{ extra.name }} + {{ formatPrice(extra.price, currency, 'de-CH') }}</p>
        </template>
        <UFormField v-if="sections.length" label="Show in" help="Leave empty for Unassigned.">
          <UCheckboxGroup v-model="fields.sections" :items="sections.map(s => ({ label: s.name, value: s.id }))" :disabled="saving" />
        </UFormField>
        <div class="workspace-actions">
          <UButton type="submit" label="Save" color="neutral" :loading="saving" :disabled="invalid || !Object.keys(changes).length" />
          <UButton label="Cancel" color="neutral" variant="ghost" :disabled="saving" @click="emit('close')" />
          <UButton label="Remove from Menu" color="error" variant="ghost" :disabled="saving" @click="remove" />
        </div>
      </UForm>
    </template>
  </UModal>
</template>

<script setup lang="ts">
import { formatPrice } from 'fireux-core/format-price'
import { parsePrice } from '../../Kitchen/shared/price'
import type { KitchenItem } from '../../Item/shared/item.model'
import type { MenuCommand } from '../shared/menu.command'
import type { MenuItem, MenuSection } from '../shared/menu.model'

const props = defineProps<{
  row: MenuItem
  item?: KitchenItem
  standalone?: boolean
  sections: MenuSection[]
  currency?: string
  save: (command: MenuCommand) => Promise<boolean>
}>()
const emit = defineEmits<{ close: [] }>()
const { id, name = '', price } = props.row
const assigned = props.sections.filter(section => section.menuItemIds.includes(id)).map(section => section.id)
const { items } = useKitchenWorkspace()
const { update } = items.collection()
const editingItem = ref(false)
const groups = [
  { key: 'options', title: 'Serving alternatives', label: 'alternative' },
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
const changes = computed(() => ({
  ...(fields.name.trim() !== name && { name: fields.name.trim() || null }),
  ...changedChoices('options'),
  ...changedChoices('extras'),
  ...(!fields.options.length && amount.value !== (price ?? null) && { price: amount.value }),
  ...((assigned.length !== fields.sections.length || assigned.some(section => !fields.sections.includes(section))) &&
    { sectionIds: fields.sections }),
}))

async function apply(command: MenuCommand) {
  if (saving.value) return
  saving.value = true
  if (await props.save(command)) emit('close')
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
