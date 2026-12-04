<!-- packages/extensions/fireux-kitchens/app/Kitchen/records/Item/components/Edit.vue -->
<template>
  <UForm :state="form" :disabled="saving" @submit="save">
    <UFormField label="Name" name="name" required>
      <UInput v-model="form.name" />
    </UFormField>

    <UFormField label="Description" name="description">
      <UTextarea v-model="form.description" />
    </UFormField>

    <UFormField label="Classification" name="item_kind">
      <USelect v-model="form.item_kind" :items="classifications" />
    </UFormField>

    <UFormField
      :label="currency ? `Price (${currency})` : 'Price'"
      name="price"
      :help="currency ? undefined : 'An Item currency is required to set a price.'"
    >
      <UInput
        v-model.optional="form.price"
        type="number"
        inputmode="decimal"
        min="0"
        step="0.01"
        :disabled="!currency && item.price === undefined"
      />
    </UFormField>

    <UButton type="submit" label="Save" :disabled="priceNeedsCurrency" :loading="saving" />
  </UForm>
</template>

<script setup lang="ts">
import type { KitchenItem, KitchenItemChanges } from '../../../../../shared/Kitchen/records/Item/item.model'

type Classification = NonNullable<KitchenItem['item_kind']> | 'unspecified'

const classifications = [
  { label: 'Unspecified', value: 'unspecified' },
  { label: 'Food', value: 'food' },
  { label: 'Drink', value: 'drink' },
  { label: 'Merchandise', value: 'merchandise' },
] satisfies { label: string; value: Classification }[]

const props = defineProps<{
  item: KitchenItem
  update: (changes: KitchenItemChanges) => Promise<void> | undefined
}>()

function draftFrom(item: KitchenItem) {
  return {
    name: item.name,
    description: item.description ?? '',
    item_kind: item.item_kind ?? ('unspecified' as Classification),
    price: item.price,
  }
}

let baseline = draftFrom(props.item)
const form = reactive({ ...baseline })
const saving = ref(false)
const currency = computed(() => props.item.currency_code)
const priceNeedsCurrency = computed(() =>
  !currency.value && form.price !== undefined && form.price !== props.item.price,
)

watch(() => props.item, (item) => {
  const next = draftFrom(item)

  function syncField<Key extends keyof typeof next>(key: Key) {
    if (form[key] === baseline[key]) form[key] = next[key]
  }

  syncField('name')
  syncField('description')
  syncField('item_kind')
  syncField('price')
  baseline = next
})

async function save() {
  if (saving.value || priceNeedsCurrency.value) return

  form.name = form.name.trim()
  form.description = form.description.trim()
  const changes: KitchenItemChanges = {}
  if (form.name !== baseline.name) changes.name = form.name
  if (form.description !== baseline.description) changes.description = form.description
  if (form.item_kind !== baseline.item_kind) {
    changes.item_kind = form.item_kind === 'unspecified' ? null : form.item_kind
  }
  if (form.price !== baseline.price) {
    changes.price = form.price ?? null
    changes.currency_code = form.price === undefined ? null : currency.value
  }
  if (!Object.keys(changes).length) return

  saving.value = true
  try {
    await props.update(changes)
  } finally {
    saving.value = false
  }
}
</script>
