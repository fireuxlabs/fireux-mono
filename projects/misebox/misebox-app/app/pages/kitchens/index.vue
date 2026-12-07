<template>
  <UContainer>
    <UPageHeader title="Kitchen directory">
      <template #links>
        <UButton to="/account" label="Account" color="neutral" variant="outline" />
      </template>
    </UPageHeader>
    <UPageBody>
      <KitchenCollection :key="accountId" :creation-enabled="false" :show-heading="false">
        <template v-if="showInspection" #inspection="{ response }">
          <KitchenJsonInspection :response="response" />
        </template>
      </KitchenCollection>
    </UPageBody>
  </UContainer>
</template>

<script setup lang="ts">
import KitchenJsonInspection from '../../dev/KitchenJsonInspection.vue'

const accountId = useAuth()?.accountId
const showInspection = import.meta.dev
</script>
