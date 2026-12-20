<!-- packages/core/fireux-core/app/components/CurrencySelect.vue -->
<template>
  <USelectMenu v-model="currency" :items="currencies" placeholder="Choose currency" />
</template>

<script setup lang="ts">
const currency = defineModel<string>()
const currencies = Intl.supportedValuesOf('currency')
</script>
