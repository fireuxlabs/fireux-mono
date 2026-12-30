<!-- packages/extensions/fireux-clients/entities/Client/components/Detail.vue -->
<template>
  <UPageHeader v-if="client?.id === props.id" :title="client.name">
    <template #title>
      <ClientPill :client="client" />
    </template>
    <template #headline>
      <UButton to="/clients" icon="i-lucide-arrow-left" color="neutral" variant="link" label="Clients" />
    </template>
    <template v-if="client.description" #description>
      <p class="record-description">{{ client.description }}</p>
    </template>
  </UPageHeader>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const { data: client, error } = await useClient().read(() => props.id)
if (error.value) throw createError({ statusCode: error.value.statusCode ?? 500 })
useHead({ title: () => client.value?.name })
</script>

<style scoped>
.record-description {
  max-inline-size: 65ch;
  white-space: pre-line;
  overflow-wrap: anywhere;
}
</style>
