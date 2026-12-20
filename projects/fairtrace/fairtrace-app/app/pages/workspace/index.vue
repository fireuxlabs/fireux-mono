<template>
  <ClientOnly>
    <AgencyDetail :agency-detail="agencyDetail" />
  </ClientOnly>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace', alias: '/' })

const { agencyDetail } = useAgencyWorkspace('enter')
</script>
