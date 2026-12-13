<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/DetailCard.vue -->
<template>
  <UCard>
    <template #header>
      <h2>{{ kitchen.name }}</h2>
    </template>
    <p v-if="kitchen.description">{{ kitchen.description }}</p>
    <dl>
      <dt v-if="kitchen.currency">Currency</dt>
      <dd v-if="kitchen.currency">{{ kitchen.currency }}</dd>
      <dt>Visibility</dt>
      <dd>{{ kitchen.visible ? 'Visible' : 'Hidden' }}</dd>
    </dl>
    <template v-if="$slots.actions" #footer>
      <slot name="actions" />
    </template>
  </UCard>
</template>

<script setup lang="ts">
import type { Kitchen } from '../server/kitchen.model'

defineProps<{ kitchen: Kitchen }>()
</script>
