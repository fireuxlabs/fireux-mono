<template>
  <UFormField label="Portion">
    <URadioGroup v-model="portion" variant="card" :items="portions" />
  </UFormField>
  <UFormField label="Extras">
    <UCheckbox v-model="aioli" label="House aioli" description="+ CHF 2.50 · contains egg" />
  </UFormField>
</template>

<script setup lang="ts">
const portion = defineModel<'single' | 'sharing'>('portion', { required: true })
const aioli = defineModel<boolean>('aioli', { required: true })

const portions = [
  { value: 'single', label: 'Single slice', description: '180 g · CHF 12.00' },
  { value: 'sharing', label: 'Sharing plate', description: '360 g · CHF 21.00' },
]
</script>
