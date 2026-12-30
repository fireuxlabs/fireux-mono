<!-- packages/extensions/fireux-clients/entities/Client/components/Detail.vue -->
<template>
  <UPageHeader v-if="client?.id === props.id" class="record-summary" :description="client.description">
    <template #title>
      <ClientPill :client="client" />
    </template>
  </UPageHeader>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const { data: client, error } = await useClient().read(() => props.id)
if (error.value) throw createError({ statusCode: error.value.statusCode ?? 500 })
if (!client.value) throw createError({ statusCode: 404 })
useHead({ title: () => client.value?.name })
</script>
