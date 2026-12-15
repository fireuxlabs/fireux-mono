<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/Collection.vue -->
<template>
  <UProgress v-if="!mounted || !ready" />
  <section v-else-if="uid" aria-label="My kitchens">
    <h2 v-if="showHeading">My kitchens</h2>
    <UAlert v-if="error" color="error" title="Could not load your Kitchens." />
    <UProgress v-else-if="!kitchens" />
    <UEmpty v-else-if="!kitchens.length" title="No Kitchens yet" />
    <ul v-else>
      <li v-for="kitchen in kitchens" :key="kitchen.id">
        <UButton
          :to="`/kitchens/${encodeURIComponent(kitchen.id)}`"
          :label="kitchen.name"
          color="neutral"
          variant="outline"
        />
      </li>
    </ul>
    <slot name="inspection" :response="data" />
  </section>
</template>

<script setup lang="ts">
const { showHeading = true } = defineProps<{ showHeading?: boolean }>()
const { ready, uid } = useAuth()
const kitchenCollection = useKitchen().collection()
const { data, error } = kitchenCollection
const kitchens = computed(() => data.value?.toSorted((a, b) =>
  a.name.localeCompare(b.name) || a.id.localeCompare(b.id),
))
const mounted = ref(false)
onMounted(() => { mounted.value = true })
</script>
