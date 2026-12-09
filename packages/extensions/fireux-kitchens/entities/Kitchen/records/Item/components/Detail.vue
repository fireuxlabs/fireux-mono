<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Detail.vue -->
<template>
  <article v-if="item" class="item-detail">
    <UBreadcrumb :items="breadcrumb" class="item-detail-breadcrumb" />
    <div class="item-detail-layout">
      <div class="item-detail-photo photo-frame photo-frame--portrait">
        <FirePhoto :src="item.image" alt="" />
      </div>
      <div class="item-detail-identity" :class="{ 'item-detail-identity--editing': editing }">
        <template v-if="editing && editingAvailable && saveChanges">
          <h2 class="title title--editorial item-detail-edit-title">Edit Item</h2>
          <KitchenItemForm
            ref="editor"
            class="item-detail-form"
            :item="item"
            :disabled="saving"
            :save-changes="saveIdentity"
          >
            <template #actions="{ saving: submitting }">
              <div class="item-detail-actions">
                <UButton class="item-detail-primary" type="submit" label="Save" :loading="submitting" />
                <UButton type="button" label="Cancel" color="neutral" variant="outline" :disabled="saving" @click="closeEditor" />
              </div>
            </template>
          </KitchenItemForm>
        </template>
        <template v-else>
          <dl>
            <dt class="item-detail-label">Classification</dt>
            <dd class="item-detail-category">{{ category }}</dd>
          </dl>
          <h2 class="title title--editorial item-detail-name">{{ item.name }}</h2>
          <p v-if="item.description" class="description item-detail-description">{{ item.description }}</p>
        </template>

        <div v-if="editingAvailable && saveChanges" class="item-detail-controls">
          <UButton
            v-if="!editing"
            ref="editAction"
            class="item-detail-primary"
            label="Edit Item"
            icon="i-lucide-pencil"
            :disabled="saving"
            @click="openEditor"
          />
          <USwitch
            class="item-detail-availability"
            label="Available"
            :description="item.available ? 'Ready for service' : 'Unavailable for service'"
            :model-value="item.available"
            :disabled="saving"
            @update:model-value="setAvailability"
          />
          <UAlert v-if="availabilityError" color="error" description="Could not update availability. Try again." />
        </div>

        <details v-if="previewItem" class="item-detail-previews" :open="!editing">
          <summary>Item previews</summary>
          <div class="item-detail-preview-grid">
            <div>
              <p class="item-detail-label">Pill</p>
              <ItemPill :item="previewItem" crop />
            </div>
            <div>
              <p class="item-detail-label">Card</p>
              <ItemCard :item="previewItem" landscape>
                <template #metadata><KitchenItemMetadata :item="item" /></template>
              </ItemCard>
            </div>
          </div>
        </details>
      </div>

      <details class="item-detail-json">
        <summary>Item JSON</summary>
        <pre class="whitespace-pre-wrap wrap-anywhere"><code>{{ JSON.stringify(item, null, 2) }}</code></pre>
      </details>
    </div>
  </article>
  <section v-else>
    <h2>Item Detail</h2>
    <p>Review the Item’s name, description, and basic information.</p>
  </section>
</template>

<script setup lang="ts">
import type { KitchenItem, KitchenItemChanges } from '../shared/item.model'

const props = defineProps<{
  item?: KitchenItem
  editingAvailable?: boolean
  saving?: boolean
  saveChanges?: (changes: Pick<KitchenItemChanges, 'name' | 'description' | 'item_kind' | 'available'>) => Promise<void>
}>()
const previewItem = computed(() => props.item && { ...props.item, price: undefined })
const category = computed(() => {
  const kind = props.item?.item_kind
  return kind ? kind.charAt(0).toUpperCase() + kind.slice(1) : 'Unspecified'
})
const breadcrumb = [
  { label: 'Menus', to: '/workspace/menus' },
  { label: 'Items', to: '/workspace/menus/items' },
  { label: 'Detail' },
]
const editing = ref(false)
const editor = useTemplateRef<{ $el: HTMLFormElement }>('editor')
const editAction = useTemplateRef<{ $el: HTMLButtonElement }>('editAction')
const availabilityError = ref(false)

async function openEditor() {
  editing.value = true
  await nextTick()
  editor.value?.$el.querySelector('input')?.focus({ preventScroll: true })
}

async function closeEditor() {
  editing.value = false
  await nextTick()
  editAction.value?.$el.focus()
}

async function saveIdentity(changes: Pick<KitchenItemChanges, 'name' | 'description' | 'item_kind'>) {
  if (!props.saveChanges) return
  await props.saveChanges(changes)
  await closeEditor()
}

async function setAvailability(available: boolean) {
  if (!props.saveChanges || props.saving || available === props.item?.available) return
  availabilityError.value = false
  try {
    await props.saveChanges({ available })
  } catch {
    availabilityError.value = true
  }
}
</script>

<style scoped>
.item-detail {
  container-type: inline-size;
  max-inline-size: 70rem;
  margin-inline: auto;
  padding-inline: .25rem;
  padding-block: .375rem 2rem;
}

.item-detail-breadcrumb {
  margin-block-end: .5625rem;
}

.item-detail-layout {
  display: grid;
  grid-template-areas: "photo" "identity" "json";
  gap: 1.5rem;
  align-items: start;
}

.item-detail-photo { grid-area: photo; }
.item-detail-identity { grid-area: identity; }

.item-detail-json {
  grid-area: json;
  color: var(--ui-text-muted);
  font-size: .8125rem;
}

.item-detail-label {
  color: var(--ui-text-muted);
  font-size: .6875rem;
  font-weight: 700;
  letter-spacing: .11em;
  text-transform: uppercase;
}

.item-detail-category {
  margin-block-start: .3rem;
  color: var(--ui-text-highlighted);
  font-weight: 600;
  font-size: .9375rem;
}

.item-detail-name {
  max-inline-size: 9ch;
  margin-block-start: 1rem;
  color: var(--ui-text-highlighted);
}

.item-detail-description {
  margin-block-start: .625rem;
}

.item-detail-controls,
.item-detail-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .875rem;
}

.item-detail-controls {
  margin-block-start: .5rem;
}

.item-detail-primary,
.item-detail-actions > button {
  min-block-size: 2.5rem;
}

.item-detail-actions > button {
  min-inline-size: 4.75rem;
  justify-content: center;
}

.item-detail-actions > button:last-child {
  min-inline-size: 5.25rem;
}

.item-detail-controls > .item-detail-primary {
  min-inline-size: 7.125rem;
  justify-content: center;
}

.item-detail-primary {
  --ui-primary: var(--ui-color-primary-950);
}

.item-detail-availability {
  --ui-primary: var(--ui-color-primary-800);
}

:global(.dark .item-detail-primary) {
  --ui-primary: var(--ui-color-primary-300);
}

:global(.dark .item-detail-availability) {
  --ui-primary: var(--ui-color-primary-400);
}

.item-detail-previews {
  margin-block-start: 1.5rem;
  padding-block-start: 1.125rem;
  border-block-start: 1px solid var(--ui-border);
}

.item-detail-previews > summary {
  color: var(--ui-text-highlighted);
  font-size: .9375rem;
  font-weight: 600;
}

.item-detail-previews > summary,
.item-detail-json > summary {
  cursor: pointer;
}

.item-detail-preview-grid,
.item-detail-form {
  display: grid;
  gap: 1rem;
}

.item-detail-preview-grid {
  margin-block-start: 1.35rem;
}

.item-detail-preview-grid .item-detail-label {
  margin-block-end: .55rem;
}

.item-detail-edit-title {
  font-size: clamp(2.625rem, 5.55cqi, 3.875rem);
}

.item-detail-form {
  max-inline-size: 31rem;
  margin-block-start: 1.25rem;
}

.item-detail-form :deep([data-slot="root"]:not(button)),
.item-detail-form :deep(:is(input, textarea, [role="combobox"])) {
  inline-size: 100%;
}

.item-detail-form :deep(textarea) {
  min-block-size: 4.375rem;
}

.item-detail-identity--editing .item-detail-controls {
  margin-block-start: 1.75rem;
}

@container (min-width: 49rem) {
  .item-detail-breadcrumb {
    margin-block-end: 1.4375rem;
  }

  .item-detail-layout {
    grid-template-areas: "photo identity" "json identity";
    grid-template-columns: minmax(0, 43.55%) minmax(0, 1fr);
    grid-template-rows: auto 1fr;
    column-gap: clamp(2rem, 4.65cqi, 3.25rem);
    row-gap: 2rem;
  }

  .item-detail-identity {
    padding-block-start: 1.625rem;
  }

  .item-detail-name {
    margin-block-start: 1.125rem;
  }

  .item-detail-description {
    margin-block-start: .875rem;
    font-size: 1.25rem;
  }

  .item-detail-controls {
    flex-direction: column;
    align-items: flex-start;
    margin-block-start: 1.625rem;
    gap: 1.5rem;
  }

  .item-detail-previews {
    margin-block-start: 1.875rem;
  }

  .item-detail-preview-grid {
    grid-template-columns: minmax(0, 13.5rem) minmax(0, 16.625rem);
    gap: 2rem;
  }

  .item-detail-form {
    margin-block-start: 1.35rem;
    gap: 1.125rem;
  }
}
</style>
