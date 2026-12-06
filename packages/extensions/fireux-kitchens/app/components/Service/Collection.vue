<!-- packages/extensions/fireux-kitchens/app/components/Service/Collection.vue -->
<template>
  <KitchenServiceCollectionSetup v-if="id && kitchen?.editingAvailable" :id="id" :menus-path="menusPath" />
  <template v-if="services">
    <UPageCard v-for="service in reviewRows" :key="service.id" :title="service.name">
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
import { collectionServiceId } from '../../../shared/Kitchen/records/Service/collection'

const props = defineProps<{ id?: string; menusPath: string }>()
const { kitchen: { data: kitchen } } = useKitchenWorkspace(props.id)
const { data: services } = useKitchenServices(props.id)
const reviewRows = computed(() => services.value?.rows.filter(service =>
  !kitchen.value?.editingAvailable || services.value?.source !== 'offerings' || service.id !== collectionServiceId,
))
</script>
