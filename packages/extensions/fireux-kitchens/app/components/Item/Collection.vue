<!-- packages/extensions/fireux-kitchens/app/components/Item/Collection.vue -->
<template>
  <template v-if="data?.rows.length">
    <UFieldGroup role="group" aria-label="Item layout">
      <UButton label="Pill" color="neutral" :variant="expanded ? 'outline' : 'solid'" :aria-pressed="!expanded" @click="expanded = false" />
      <UButton label="Card" color="neutral" :variant="expanded ? 'solid' : 'outline'" :aria-pressed="expanded" @click="expanded = true" />
    </UFieldGroup>
    <UPageGrid v-if="expanded">
      <ItemCard
        v-for="item in data.rows"
        :key="item.id"
        :item="item"
        :currency="item.currency_code"
        :to="`${path}/${encodeURIComponent(item.id)}`"
      />
    </UPageGrid>
    <div v-else>
      <ItemPill
        v-for="item in data.rows"
        :key="item.id"
        :item="item"
        :currency="item.currency_code"
        :to="`${path}/${encodeURIComponent(item.id)}`"
      />
    </div>
  </template>
</template>

<script setup lang="ts">
const kitchenId = useKitchenId()
const { data } = useAuthRead(kitchenId ? `/api/kitchen/${encodeURIComponent(kitchenId)}/items` : undefined)

const route = useRoute()
const path = computed(() => route.path.replace(/\/$/, ''))
const expanded = ref(false)
</script>
