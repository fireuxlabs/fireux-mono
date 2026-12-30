<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/Detail.vue -->
<template>
  <UPageHeader v-if="kitchen?.id === props.id" :title="kitchen.name">
    <template #title>
      <KitchenPill :kitchen="kitchen" />
    </template>
    <template #headline>
      <UButton to="/kitchens" icon="i-lucide-arrow-left" color="neutral" variant="link" label="Kitchens" />
    </template>
    <template v-if="kitchen.description" #description>
      <p class="record-description">{{ kitchen.description }}</p>
    </template>
  </UPageHeader>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const { data: kitchen, error } = await useKitchen().read(() => props.id)
if (error.value) throw createError({ statusCode: error.value.statusCode ?? 500 })
useHead({ title: () => kitchen.value?.name })
</script>

<style scoped>
.record-description {
  max-inline-size: 65ch;
  white-space: pre-line;
  overflow-wrap: anywhere;
}
</style>
