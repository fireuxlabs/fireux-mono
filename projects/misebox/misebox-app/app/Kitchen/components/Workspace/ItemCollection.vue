<!-- projects/misebox/misebox-app/app/Kitchen/components/Workspace/ItemCollection.vue -->
<template>
  <UButton v-if="kitchen?.editingAvailable" :disabled="creating" :label="adding ? 'Cancel' : 'Add Item'" @click="adding = !adding" />
  <KitchenItemForm v-if="kitchen?.editingAvailable && adding" :save-changes="createItem" />
  <KitchenItemCollection :items="data?.rows" :base-path="basePath" />
</template>

<script setup lang="ts">
const { kitchenId, basePath } = defineProps<{ kitchenId?: string; basePath: string }>()
const { kitchen: { data: kitchen }, capabilities } = useKitchenWorkspace(kitchenId)
const { data, create, creating } = capabilities.items.collection()
const adding = ref(false)
const router = useRouter()

async function createItem(input: Parameters<typeof create>[0]) {
  const item = await create(input)
  if (item) await router.push(`${basePath.replace(/\/$/, '')}/${encodeURIComponent(item.id)}`)
}
</script>
