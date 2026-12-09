<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Form.vue -->
<template>
  <UForm :state="form" :validate="validate" :disabled="saving || disabled" @submit="save">
    <UFormField label="Name" name="name" required>
      <UInput v-model="form.name" />
    </UFormField>

    <UFormField label="Description" name="description">
      <UTextarea v-model="form.description" />
    </UFormField>

    <UFormField label="Classification" name="item_kind">
      <USelect v-model="form.item_kind" :items="classifications" />
    </UFormField>

    <slot name="actions" :saving="saving">
      <UButton type="submit" :label="item ? 'Save' : 'Create Item'" :loading="saving" />
    </slot>
    <UAlert v-if="error" color="error" :description="error" />
  </UForm>
</template>

<script setup lang="ts">
import type { KitchenItem, KitchenItemChanges } from '../shared/item.model'

type KitchenItemIdentityChanges = Pick<KitchenItemChanges, 'name' | 'description' | 'item_kind'>

type Classification = NonNullable<KitchenItem['item_kind']> | 'unspecified'

const classifications = [
  { label: 'Unspecified', value: 'unspecified' },
  { label: 'Food', value: 'food' },
  { label: 'Drink', value: 'drink' },
  { label: 'Merchandise', value: 'merchandise' },
] satisfies { label: string; value: Classification }[]

const props = defineProps<{
  item?: KitchenItem
  disabled?: boolean
  saveChanges: (changes: KitchenItemIdentityChanges) => Promise<void> | undefined
}>()

function draftFrom(item?: KitchenItem) {
  return {
    name: item?.name ?? '',
    description: item?.description ?? '',
    item_kind: item?.item_kind ?? ('unspecified' as Classification),
  }
}

let baseline = draftFrom(props.item)
const form = reactive({ ...baseline })
const saving = ref(false)
const error = ref('')

watch(() => props.item, (item) => {
  const next = draftFrom(item)

  function syncField<Key extends keyof typeof next>(key: Key) {
    if (form[key] === baseline[key]) form[key] = next[key]
  }

  syncField('name')
  syncField('description')
  syncField('item_kind')
  baseline = next
})

function validate() {
  return form.name.trim() ? [] : [{ name: 'name', message: 'Enter an Item name.' }]
}

async function save() {
  if (saving.value || props.disabled) return

  form.name = form.name.trim()
  form.description = form.description.trim()
  const changes: KitchenItemIdentityChanges = {}
  if (form.name !== baseline.name) changes.name = form.name
  if (form.description !== baseline.description) changes.description = form.description
  if (form.item_kind !== baseline.item_kind) {
    changes.item_kind = form.item_kind === 'unspecified' ? null : form.item_kind
  }
  if (!Object.keys(changes).length) return

  saving.value = true
  error.value = ''
  try {
    await props.saveChanges(changes)
  } catch {
    error.value = props.item ? 'Could not save the Item. Try again.' : 'Could not create the Item. Try again.'
  } finally {
    saving.value = false
  }
}
</script>
