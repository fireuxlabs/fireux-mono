<!-- projects/misebox/misebox-app/app/pages/kitchens/index.vue -->
<template>
  <UContainer>
    <UPageHeader title="Kitchen directory">
      <template #links>
        <UButton to="/account" label="Account" color="neutral" variant="outline" />
      </template>
    </UPageHeader>
    <UPageBody>
      <KitchenCollection :key="uid" :creation-enabled="false" :show-heading="false">
        <template v-if="showInspection" #inspection="{ response }">
          <KitchenJsonInspection :response="response" />
        </template>
      </KitchenCollection>
    </UPageBody>
  </UContainer>
</template>

<script setup lang="ts">
import KitchenJsonInspection from '../../dev/KitchenJsonInspection.vue'

const { uid } = useAuth()
const showInspection = import.meta.dev
</script>
