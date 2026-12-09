<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Filters.vue -->
<template>
  <div class="item-filters" :class="{ 'item-filters--mobile': mobile }">
    <URadioGroup
      v-model="availability"
      legend="Availability"
      :items="availabilityOptions"
      :indicator="mobile ? 'start' : 'hidden'"
      :variant="mobile ? 'list' : 'card'"
    >
      <template #label="{ item }">
        <span>{{ item.label }}</span>
        <span class="item-filter-count">{{ item.count }}</span>
      </template>
    </URadioGroup>
    <URadioGroup
      v-model="kind"
      legend="Classification"
      :items="kindOptions"
      :indicator="mobile ? 'start' : 'hidden'"
      :variant="mobile ? 'list' : 'card'"
    >
      <template #label="{ item }">
        <span>{{ item.label }}</span>
        <span class="item-filter-count">{{ item.count }}</span>
      </template>
    </URadioGroup>
  </div>
</template>

<script setup lang="ts">
type Option = { label: string; value: string; count: number }
defineProps<{ availabilityOptions: Option[]; kindOptions: Option[]; mobile?: boolean }>()
const availability = defineModel<string>('availability', { required: true })
const kind = defineModel<string>('kind', { required: true })
</script>

<style scoped>
.item-filters {
  display: grid;
  gap: 1.75rem;
}

.item-filters :deep([data-slot="legend"]) {
  margin-block-end: .625rem;
  color: var(--ui-text-muted);
  font-size: .6875rem;
  font-weight: 700;
  letter-spacing: .1em;
  text-transform: uppercase;
}

.item-filters :deep([data-slot="fieldset"]) { gap: .25rem; }

.item-filters :deep([data-slot="item"]) {
  align-items: center;
  min-block-size: 2rem;
  padding: .3rem .6rem;
  border: 0;
  border-radius: var(--ui-radius);
}

.item-filters :deep([data-slot="item"]:has([data-state="checked"])) {
  background: var(--ui-bg-elevated);
}

.item-filters :deep([data-slot="item"]:has(:focus-visible)) {
  outline: 2px solid var(--ui-primary);
  outline-offset: -2px;
}

.item-filters :deep([data-slot="label"]) {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: .5rem;
  width: 100%;
  cursor: pointer;
}

.item-filters :deep([data-slot="item"]:not(:has([data-state="checked"])) [data-slot="label"]) {
  font-weight: 400;
}

.item-filter-count {
  color: var(--ui-text-muted);
  font-variant-numeric: tabular-nums;
  font-weight: 400;
}

.item-filters--mobile :deep([data-slot="legend"]) {
  color: var(--ui-text-highlighted);
  font-size: .9375rem;
  letter-spacing: normal;
  text-transform: none;
}

.item-filters--mobile :deep([data-slot="item"]) {
  min-block-size: 2.25rem;
}
</style>
