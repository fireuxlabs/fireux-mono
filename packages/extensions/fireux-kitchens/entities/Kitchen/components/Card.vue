<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/Card.vue -->
<template>
  <UCard>
    <template #header>
      <h2>{{ kitchen.name }}</h2>
    </template>
    <p v-if="kitchen.description">{{ kitchen.description }}</p>
    <dl>
      <dt v-if="kitchen.identity?.currency">Currency</dt>
      <dd v-if="kitchen.identity?.currency">{{ kitchen.identity?.currency }}</dd>
      <dt>Visibility</dt>
      <dd>{{ kitchen.identity?.visible ? 'Visible' : 'Hidden' }}</dd>
    </dl>
  </UCard>
</template>

<script setup lang="ts">
import type { Kitchen } from '../shared/kitchen.model'

defineProps<{ kitchen: Pick<Kitchen, 'name' | 'description' | 'identity'> }>()
</script>
