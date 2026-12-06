<!-- projects/misebox/misebox-app/app/pages/workspace/orders.vue -->
<template>
  <IncomingOrders :kitchen-id="id" />
</template>

<script setup lang="ts">
import IncomingOrders from '~/components/Orders/Incoming.vue'

definePageMeta({ layout: 'workspace' })
const id = useWorkspaceKitchenId()
</script>
