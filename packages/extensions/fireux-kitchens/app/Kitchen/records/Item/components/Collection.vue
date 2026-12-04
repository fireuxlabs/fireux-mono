<!-- packages/extensions/fireux-kitchens/app/Kitchen/records/Item/components/Collection.vue -->
<template>
  <template v-if="items?.rows.length">
    <UFieldGroup role="group" aria-label="Item layout">
      <UButton label="Pill" color="neutral" :variant="expanded ? 'outline' : 'solid'" :aria-pressed="!expanded" @click="expanded = false" />
      <UButton label="Card" color="neutral" :variant="expanded ? 'solid' : 'outline'" :aria-pressed="expanded" @click="expanded = true" />
    </UFieldGroup>
    <UPageGrid v-if="expanded">
      <ItemCard
        v-for="item in items.rows"
        :key="item.id"
        :item="item"
        :currency="item.currency_code"
        :to="itemTo(item.id)"
      />
    </UPageGrid>
    <div v-else>
      <ItemPill
        v-for="item in items.rows"
        :key="item.id"
        :item="item"
        :currency="item.currency_code"
        :to="itemTo(item.id)"
      />
    </div>
  </template>
</template>

<script setup lang="ts">
const { data: items } = useKitchenItems()
const route = useRoute()
const expanded = ref(false)

function itemTo(id: string) {
  return `${route.path.replace(/\/$/, '')}/${encodeURIComponent(id)}`
}
</script>
