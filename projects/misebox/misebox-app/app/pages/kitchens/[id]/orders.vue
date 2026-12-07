<!-- projects/misebox/misebox-app/app/pages/kitchens/[id]/orders.vue -->
<template>
  <IncomingOrders :kitchen-id="id" />
</template>

<script setup lang="ts">
import IncomingOrders from '~/components/Orders/Incoming.vue'

const param = useRoute().params.id
const id = typeof param === 'string' ? param : undefined
</script>
