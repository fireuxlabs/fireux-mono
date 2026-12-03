<!-- packages/extensions/fireux-kitchens/app/components/Service/Collection.vue -->
<template>
  <template v-if="data">
    <UPageCard v-for="service in data.rows" :key="service.id" :title="service.name">
      <UBadge v-if="service.enabled !== undefined" color="neutral" variant="subtle">
        {{ service.enabled ? 'Enabled in configuration' : 'Disabled in configuration' }}
      </UBadge>
      <p>{{ service.menuIds.length }} linked {{ service.menuIds.length === 1 ? 'menu' : 'menus' }}</p>
      <ul v-if="service.interactions.length" aria-label="Saved interactions">
        <li v-for="(interaction, index) in service.interactions" :key="index">
          {{ interaction.type.replaceAll('_', ' ') }} · {{ interaction.enabled ? 'Enabled in configuration' : 'Disabled in configuration' }}
        </li>
      </ul>
    </UPageCard>
  </template>
</template>

<script setup lang="ts">
const kitchenId = useKitchenId()
const { data } = useAuthRead(kitchenId ? `/api/kitchen/${encodeURIComponent(kitchenId)}/services` : undefined)
</script>
