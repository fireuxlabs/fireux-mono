<!-- projects/misebox/misebox-app/app/pages/docs/components/kitchen/index.vue -->
<template>
  <UPage>
    <UPageHeader title="Kitchen" description="A Kitchen owns its culinary records and production context.">
      <template #links>
        <UButton to="/docs/components/kitchen/item" label="KitchenItem" color="neutral" variant="outline" />
      </template>
    </UPageHeader>
    <UPageBody>
      <KitchenCard :kitchen="kitchen" />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'docs' })

useHead({ title: 'Kitchen · Misebox Components' })

const kitchen = {
  name: 'Example Kitchen',
  description: '',
  identity: { currency: 'CHF', visible: false },
}
</script>
