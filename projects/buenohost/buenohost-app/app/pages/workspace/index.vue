<template>
  <ClientOnly>
    <PropertyDetail :property-detail="propertyDetail" />
  </ClientOnly>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace', alias: '/' })

const { propertyDetail } = usePropertyWorkspace('enter')
</script>
