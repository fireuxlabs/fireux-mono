<!-- projects/slap/yellow-velo/app/pages/products/[id].vue -->
<template>
  <UContainer>
    <UPage>
      <UPageBody>
        <UButton to="/products" color="neutral" variant="outline" label="Back to the shop" />
        <UPageCard v-if="product" :description="product.description">
          <template #title><h1>{{ product.name }}</h1></template>
          <template v-if="product.image_url" #header>
            <img :src="product.image_url" :alt="product.image_alt ?? product.name" />
          </template>
          <template #footer>
            <UBadge v-if="product.kind === 'concept'" color="neutral" label="Concept · not available to order" />
            <strong v-else>{{ formatPrice(product.price, product.currency, 'de-CH') ?? 'Ask in the shop' }}</strong>
          </template>
        </UPageCard>
        <UEmpty v-else-if="error?.statusCode === 404" title="Product not found" />
        <UAlert v-else-if="error" title="The shop is temporarily unavailable." color="neutral">
          <template #actions><UButton label="Try again" @click="refresh()" /></template>
        </UAlert>
        <UEmpty v-else loading title="Loading the product…" />
      </UPageBody>
    </UPage>
  </UContainer>
</template>

<script setup lang="ts">
import { formatPrice } from 'fireux-core/format-price'

definePageMeta({ layout: 'landing', colorMode: 'light', props: true })
const props = defineProps<{ id: string }>()
const { data, status, error, refresh } = await useProduct().read(() => props.id)
const product = computed(() => status.value === 'success' && data.value?.id === props.id ? data.value : undefined)
useSeoMeta({
  title: () => product.value ? product.value.name + ' | Yellow Velo' : 'Shop | Yellow Velo',
  description: () => product.value?.description,
})
</script>
