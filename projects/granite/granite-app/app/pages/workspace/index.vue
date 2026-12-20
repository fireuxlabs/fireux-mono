<template>
  <ClientOnly>
    <PortfolioDetail :portfolio-detail="portfolioDetail" />
  </ClientOnly>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace', alias: '/' })

const { portfolioDetail } = usePortfolioWorkspace('enter')
</script>
