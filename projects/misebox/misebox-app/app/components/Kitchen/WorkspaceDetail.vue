<!-- projects/misebox/misebox-app/app/components/Kitchen/WorkspaceDetail.vue -->
<template>
  <template v-if="kitchen">
    <Teleport to="#workspace-entity-name">
      {{ kitchen.name }}
    </Teleport>
    <KitchenDetailCard :kitchen="kitchen" />
    <template v-if="kitchen.editingAvailable">
      <UFormField label="Kitchen name" name="kitchenName" :error="error">
        <UInput :model-value="name" maxlength="80" @update:model-value="rename" />
      </UFormField>
      <p v-if="saving" role="status">Saving name…</p>
    </template>
  </template>
  <UAlert v-else-if="detailError" color="error" title="Could not load the Kitchen." />
</template>

<script setup lang="ts">
const detail = useKitchenWorkspace().detail()
const { data: kitchen, error: detailError } = detail
const { name, saving, error, rename } = detail.editName()
</script>
