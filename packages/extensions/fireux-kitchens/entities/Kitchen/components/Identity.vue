<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/Identity.vue -->
<template>
  <template v-if="kitchen">
    <UPageHeader
      title="Identity & Brand"
      :headline="kitchen.name"
      description="Name and description save automatically when you leave each field."
    >
      <template #links>
        <UButton to="/workspace" label="View Kitchen" icon="i-lucide-chef-hat" variant="soft" />
      </template>
    </UPageHeader>
    <UPageBody>
      <UPageList :key="JSON.stringify([user?.uid, kitchen.id])" divide>
        <KitchenIdentityForm :name="kitchen.name" :description="kitchen.description" />
        <KitchenCurrency :currency="kitchen.identity.currency" />
      </UPageList>
    </UPageBody>
  </template>
  <UAlert v-else-if="error" color="error" title="Could not load the Kitchen." />
  <UProgress v-else-if="status === 'pending'" />
</template>

<script setup lang="ts">
const { user } = useAuth()
const { kitchen, status, error } = useKitchenWorkspace()
</script>
