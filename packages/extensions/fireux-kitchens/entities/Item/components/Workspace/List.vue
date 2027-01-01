<!-- packages/extensions/fireux-kitchens/entities/Item/components/Workspace/List.vue -->
<template>
  <WorkspaceWorkingIndex title="Items" :records="items"
    :search-text="record => [record.name, record.description].join(' ')" :open-record="itemTo" :contained="!itemTo">
    <template v-if="$slots.actions" #actions><slot name="actions" /></template>
    <template #cell="{ record, selected, select }">
      <KitchenItemCell :kitchen-id="kitchenId" :item="record" :to="null" :selected="selected" @select="select" />
    </template>
    <template #focus="{ record }">
      <KitchenItemWorkspaceInFocus :key="record.id" :item="record" :to="itemTo?.(record.id)" :update="update" />
    </template>
    <slot />
  </WorkspaceWorkingIndex>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import type { ItemRead } from '../../shared/item.model'

defineProps<{
  kitchenId: string
  items?: readonly ItemRead[]
  itemTo?: (id: string) => RouteLocationRaw
  update?: ReturnType<typeof useItem>['update']
}>()
</script>
