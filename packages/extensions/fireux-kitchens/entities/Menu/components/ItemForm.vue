<!-- packages/extensions/fireux-kitchens/entities/Menu/components/ItemForm.vue -->
<template>
  <UModal
    :open="true" :dismissible="false" :close="false"
    :title="create ? 'Another MenuItem' : 'Edit MenuItem'"
    :description="itemName"
  >
    <template #body>
      <KitchenCurrency v-if="!currency" orientation="vertical" />
      <form id="menu-item-form" class="workspace-form" @submit.prevent="submit">
        <UFormField label="Name on this Menu" :hint="create ? 'Required' : 'Optional'">
          <UInput v-model="name" class="field" size="xl" maxlength="80" :required="create" :placeholder="itemName" :disabled="busy" />
        </UFormField>
        <UFormField v-if="sections.length" label="Show in" help="One price list across all selected sections. Leave empty for Unassigned.">
          <UCheckboxGroup
            v-model="sectionIds" :items="sections.map(s => ({ label: s.name, value: s.id }))"
            :disabled="busy"
          />
        </UFormField>
        <UFormField label="Pricing" :hint="currency">
          <USelect
            v-model="pricing" size="xl" aria-label="Pricing" class="field"
            :items="['Unpriced', 'Single price', 'Named options']" :disabled="busy || !currency"
          />
        </UFormField>
        <UFormField v-if="pricing === 'Single price'" label="Selling price">
          <UInput v-model="price" class="field" size="xl" inputmode="decimal" placeholder="0.00" required :disabled="busy" />
        </UFormField>
        <template v-for="group in groups" :key="group.label">
          <USeparator :label="group.label" />
          <p v-if="group.rows.length">{{ group.help }}</p>
          <fieldset v-for="(choice, i) in group.rows" :key="choice.id" :disabled="busy">
            <legend>{{ group.unit }} {{ i + 1 }} · {{ group.unit === 'Extra' ? '+' : '' }}{{ currency }}</legend>
            <UFieldGroup class="field" size="lg">
              <UInput
                v-model="choice.name" class="field" maxlength="80" required placeholder="Name"
                :aria-label="group.unit + ' ' + (i + 1) + ' name'"
              />
              <UInput
                v-model="choice.price" class="field" inputmode="decimal" required
                :placeholder="group.unit === 'Option' ? 'Price' : 'Amount'"
                :aria-label="group.unit + ' ' + (i + 1) + ' price'"
              />
              <UButton
                color="neutral" variant="outline" icon="i-lucide-trash-2" :aria-label="'Remove ' + group.unit + ' ' + (i + 1)"
                @click="group.rows.splice(i, 1)"
              />
            </UFieldGroup>
            <UInput
              v-if="group.unit === 'Option'" v-model="choice.description" class="field" maxlength="500"
              placeholder="Description (optional)" :aria-label="'Option ' + (i + 1) + ' description'"
            />
          </fieldset>
          <UButton
            color="neutral" variant="outline" icon="i-lucide-plus" :disabled="busy"
            :label="'Add ' + group.unit.toLowerCase()" @click="group.rows.push(newChoice())"
          />
        </template>
        <UAlert v-if="invalidPrice" color="warning" title="Enter a price of zero or more with up to two decimals." />
        <UAlert v-if="failed" color="error" :title="error || 'Could not save this MenuItem. Please try again.'" />
      </form>
    </template>
    <template #footer>
      <UButton color="neutral" type="submit" form="menu-item-form" :disabled="busy || !valid" :label="create ? 'Add MenuItem' : 'Save MenuItem'" />
      <UButton color="neutral" variant="ghost" :disabled="busy" label="Cancel" @click="emit('close')" />
    </template>
  </UModal>
</template>

<script setup lang="ts">
import type { MenuCommand } from '../shared/menu.command'
import type { ItemOption, MenuItem, MenuSection } from '../shared/menu.model'
import { parsePrice } from '../../Kitchen/shared/price'

const props = defineProps<{
  row: MenuItem
  itemName?: string
  create: boolean
  sections: MenuSection[]
  active: string | null
  currency?: string
  busy: boolean
  error: string
  save: (command: MenuCommand) => Promise<boolean>
}>()
const emit = defineEmits<{ close: []; saved: [sections: string[]] }>()
const initial = props.create ? undefined : props.row
const name = ref(initial?.name ?? '')
const sectionIds = ref(props.sections
  .filter(section => props.create ? section.id === props.active : section.menuItemIds.includes(props.row.id))
  .map(section => section.id))
const pricing = ref(initial?.options ? 'Named options' : initial?.price !== undefined ? 'Single price' : 'Unpriced')
const price = ref(initial?.price?.toFixed(2) ?? '')
const failed = ref(false)

function newChoice(row?: ItemOption) {
  return {
    id: row?.id ?? crypto.randomUUID(),
    name: row?.name ?? '',
    description: row?.description ?? '',
    price: row?.price.toFixed(2) ?? '',
  }
}

const options = ref(initial?.options?.map(newChoice) ?? [])
const extras = ref(initial?.extras?.map(newChoice) ?? [])
watch(pricing, value => {
  if (value === 'Named options' && !options.value.length) options.value.push(newChoice())
})
const groups = computed(() => [
  ...(pricing.value === 'Named options' ? [{
    label: 'Named options', unit: 'Option', rows: options.value, help: 'Enter the full selling price for each alternative.',
  }] : []),
  ...(props.currency ? [{
    label: 'Optional extras', unit: 'Extra', rows: extras.value, help: 'These amounts are added to the selling price.',
  }] : []),
])
const amounts = computed(() => [
  ...(pricing.value === 'Single price' ? [price.value] : []),
  ...groups.value.flatMap(group => group.rows.map(row => row.price)),
].map(parsePrice))
const invalidPrice = computed(() => amounts.value.some(Number.isNaN))
const valid = computed(() => (!props.create || !!name.value.trim()) &&
  (pricing.value !== 'Named options' || !!options.value.length) &&
  groups.value.every(group => group.rows.every(row => row.name.trim())) &&
  !invalidPrice.value && !amounts.value.includes(null))

function priced(row: ReturnType<typeof newChoice>) {
  return { id: row.id, name: row.name.trim(), price: parsePrice(row.price)! }
}

async function submit() {
  if (!valid.value || props.busy) return
  const saved = await props.save({
    action: props.create ? 'addMenuItem' : 'editMenuItem',
    menuItemId: props.row.id,
    sectionIds: sectionIds.value,
    fields: {
      ...(name.value.trim() && { name: name.value.trim() }),
      ...(pricing.value === 'Single price' && { price: parsePrice(price.value)! }),
      ...(pricing.value === 'Named options' && {
        options: options.value.map(row => ({
          ...priced(row), ...(row.description.trim() && { description: row.description.trim() }),
        })),
      }),
      ...(extras.value.length && { extras: extras.value.map(priced) }),
    },
  })
  failed.value = !saved
  if (saved) emit('saved', sectionIds.value)
}
</script>
