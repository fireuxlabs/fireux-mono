<!-- projects/misebox/misebox-app/app/Kitchen/components/Switcher.vue -->
<template>
  <UDropdownMenu v-if="kitchen && items.length" :items="items">
    <UButton
      :label="kitchen.name"
      :aria-label="`Switch Kitchen, current Kitchen: ${kitchen.name}`"
      color="neutral"
      variant="ghost"
      trailing-icon="i-lucide-chevron-down"
    />
  </UDropdownMenu>
  <span v-else-if="kitchen">{{ kitchen.name }}</span>
</template>

<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

const selection = useKitchenSelection()
defineProps<{ kitchen?: { name: string } | null }>()
const { data: kitchens } = useKitchen()

const items = computed<DropdownMenuItem[]>(() => {
  const selected = selection.value
  if (!selected) return []

  return (kitchens.value ?? [])
    .filter(choice => choice.id !== selected.id)
    .map(({ id, name }) => ({
      label: name,
      onSelect: () => {
        if (selection.value === selected) selection.value = { id, uid: selected.uid }
      },
    }))
})
</script>
