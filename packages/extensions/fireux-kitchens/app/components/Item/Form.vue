<!-- packages/extensions/fireux-kitchens/app/components/Item/Form.vue -->
<template>
  <UPageCard
    :title="item ? 'Edit item' : 'New item'"
    :description="preview ? 'Try the fields here. This preview cannot save Items.' : undefined"
  >
    <UForm :state="form" :validate="validate" :disabled="submitting" @submit="submit">
      <UFormField label="Name" name="name" required>
        <UInput v-model="form.name" />
      </UFormField>
      <UFormField label="Description" name="description">
        <UTextarea v-model="form.description" />
      </UFormField>
      <UFormField label="Kind" name="kind">
        <USelect v-model="form.kind" :items="kinds" />
      </UFormField>

      <UAlert
        v-if="item?.sellingTermsIssue"
        color="warning"
        variant="subtle"
        title="Saved selling terms need review"
        description="You can edit the name, description and kind. This form preserves the saved prices and choices."
      />
      <template v-else>
        <UFormField v-if="!hasFullPrice" label="Fixed price" name="price" description="Leave blank for an unpriced Item.">
          <UInputNumber v-model="form.price" :min="0" :step="0.01" :step-snapping="false" :increment="false" :decrement="false" />
        </UFormField>
        <UFormField
          v-if="form.price !== null || form.groups.length || form.currency"
          label="Currency"
          name="currency"
          description="The same currency applies to all prices on this Item."
        >
          <UInput v-model="form.currency" placeholder="CHF" maxlength="3" />
        </UFormField>

        <UFormField label="Choice groups" name="groups">
          <UButton
            type="button"
            label="Add choice group"
            color="neutral"
            variant="outline"
            :disabled="form.groups.length >= 10"
            @click="addGroup"
          />
        </UFormField>
        <UCard v-for="(group, groupIndex) in form.groups" :key="group.id">
          <UFormField :label="`Choice group ${groupIndex + 1} name`" :name="`groups.${groupIndex}.name`">
            <UInput v-model="group.name" maxlength="80" />
          </UFormField>
          <UFormField label="Price type" :name="`groups.${groupIndex}.pricing`">
            <USelect v-model="group.pricing" :items="pricingTypes" />
          </UFormField>
          <p v-if="group.pricing === 'full'">The customer chooses exactly one price.</p>
          <template v-else>
            <UFormField label="Minimum selections" :name="`groups.${groupIndex}.min`">
              <UInputNumber v-model="group.min" :min="0" />
            </UFormField>
            <UFormField label="Maximum selections" :name="`groups.${groupIndex}.max`" description="Leave blank for no limit.">
              <UInputNumber v-model="group.max" :min="1" />
            </UFormField>
          </template>
          <fieldset v-for="(option, optionIndex) in group.options" :key="option.id">
            <legend>Option {{ optionIndex + 1 }}</legend>
            <UFormField label="Option name" :name="`groups.${groupIndex}.options.${optionIndex}.label`">
              <UInput v-model="option.label" maxlength="140" />
            </UFormField>
            <UFormField label="Option price" :name="`groups.${groupIndex}.options.${optionIndex}.price`">
              <UInputNumber v-model="option.price" :min="0" :step="0.01" :step-snapping="false" :increment="false" :decrement="false" />
            </UFormField>
            <UButton
              v-if="group.options.length > 1"
              type="button"
              :label="`Remove option ${optionIndex + 1}`"
              color="neutral"
              variant="ghost"
              @click="group.options.splice(optionIndex, 1)"
            />
          </fieldset>
          <template #footer>
            <UButton
              type="button"
              label="Add option"
              color="neutral"
              variant="outline"
              :disabled="group.options.length >= 50"
              @click="group.options.push(newOption())"
            />
            <UButton
              type="button"
              label="Remove choice group"
              color="neutral"
              variant="ghost"
              @click="form.groups.splice(groupIndex, 1)"
            />
          </template>
        </UCard>
      </template>
      <UAlert v-if="error" color="error" variant="subtle" :title="error" role="alert" />
      <UButton type="submit" :label="item ? 'Save changes' : 'Create item'" :loading="submitting" :disabled="preview || (!!item && !hasChanges)" />
      <UButton type="button" :label="preview ? 'Close preview' : 'Cancel'" color="neutral" variant="ghost" @click="emit('cancel')" />
    </UForm>
  </UPageCard>
</template>

<script setup lang="ts">
import type { InternalApi } from 'nitropack/types'
import type { ItemChoiceGroup } from '../../../src/runtime/kitchen/utils/item-choices'
import { isItemCurrency, normalizeItemSellingTerms } from '../../../src/runtime/kitchen/utils/item-selling-terms'

type KitchenItem = InternalApi['/api/kitchen/:id/items/:itemId/detail']['get']['item']
type OptionDraft = Omit<ItemChoiceGroup['options'][number], 'price'> & { price: number | null }
type GroupDraft = Omit<ItemChoiceGroup, 'min' | 'options'> & { min: number | null; options: OptionDraft[] }

const props = defineProps<{
  kitchenId: string
  item?: KitchenItem
  preview?: boolean
}>()
const emit = defineEmits<{
  saved: [item: KitchenItem]
  cancel: []
}>()
const originalName = props.item?.name ?? ''
const originalDescription = props.item?.description ?? ''
const originalKind = props.item?.item_kind ?? 'unspecified'
const form = reactive({
  name: originalName,
  description: originalDescription,
  kind: originalKind,
  price: props.item?.price ?? null,
  currency: props.item?.currency_code ?? '',
  groups: (props.item?.choice_groups ?? []).map(group => ({
    ...group,
    options: group.options.map(option => ({ ...option })),
  })) as GroupDraft[],
})
const kinds = [
  { label: 'Unspecified', value: 'unspecified' },
  { label: 'Food', value: 'food' },
  { label: 'Drink', value: 'drink' },
]
const pricingTypes = [
  { label: 'Full price', value: 'full' },
  { label: 'Additional price', value: 'additional' },
]
const session = useAuth()
const submitting = ref(false)
const error = ref('')
let request: AbortController | undefined

const hasFullPrice = computed(() => form.groups.some(group => group.pricing === 'full'))
const terms = computed(() => ({
  price: hasFullPrice.value ? null : form.price,
  currency_code: form.currency.trim().toUpperCase() || null,
  choice_groups: form.groups.map(group => ({
    ...group,
    ...(group.pricing === 'full' && { min: 1, max: 1 }),
    options: group.options.map(option => ({ ...option })),
  })),
}))
const originalTerms = JSON.stringify(terms.value)
const termsChanged = computed(() => !props.item?.sellingTermsIssue && JSON.stringify(terms.value) !== originalTerms)
const draft = computed(() => ({
  ...((!props.item || form.name !== originalName) && { name: form.name }),
  ...(form.description !== originalDescription && { description: form.description }),
  ...(form.kind !== originalKind && { item_kind: form.kind === 'unspecified' ? null : form.kind }),
  ...(termsChanged.value && { sellingTerms: terms.value }),
}))
const hasChanges = computed(() => Object.keys(draft.value).length > 0)

function newOption(): OptionDraft {
  return { id: crypto.randomUUID(), label: '', price: null }
}

function addGroup() {
  form.groups.push({
    id: crypto.randomUUID(),
    name: '',
    pricing: 'additional',
    min: 0,
    max: null,
    options: [newOption()],
  })
}

function validate(state: typeof form) {
  if (!state.name.trim()) return [{ name: 'name', message: 'Enter an Item name.' }]
  if (!termsChanged.value) return []
  if ((terms.value.price !== null || hasFullPrice.value || terms.value.currency_code !== null) &&
    !isItemCurrency(terms.value.currency_code)) {
    return [{ name: 'currency', message: 'Enter a supported currency code such as CHF.' }]
  }
  try {
    normalizeItemSellingTerms(terms.value)
  } catch (error) {
    return [{ name: 'groups', message: error instanceof Error ? error.message : 'Review the selling terms.' }]
  }
  return []
}

watch(() => session?.user.value, () => request?.abort(), { flush: 'sync' })
onScopeDispose(() => request?.abort())

async function submit() {
  if (props.preview) return

  const user = session?.user.value
  if (!session?.ready.value || !user || submitting.value || !hasChanges.value) return

  const body = draft.value
  const controller = new AbortController()
  const { signal } = controller
  request = controller
  submitting.value = true
  error.value = ''

  try {
    const token = await user.getIdToken()
    if (signal.aborted) return
    const path = `/api/kitchen/${encodeURIComponent(props.kitchenId)}/items` as const
    const options = { body, signal, headers: { Authorization: `Bearer ${token}` }, retry: 0 }
    const saved = props.item
      ? await $fetch(`${path}/${encodeURIComponent(props.item.id)}/update`, { ...options, method: 'PATCH' })
      : await $fetch(`${path}/create`, { ...options, method: 'POST' })
    if (!signal.aborted) emit('saved', saved)
  } catch (cause) {
    if (!signal.aborted) {
      const response = cause as { statusCode?: number; statusMessage?: string } | null
      error.value = (response?.statusCode === 400 || response?.statusCode === 409) && response.statusMessage
        ? response.statusMessage
        : 'Could not save this item. Please try again.'
    }
  } finally {
    request = undefined
    submitting.value = false
  }
}
</script>
