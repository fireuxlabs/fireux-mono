<!-- projects/bringli/bringli-app/app/pages/home.vue -->
<template><LandingIndex /></template>
<script setup lang="ts">
import LandingIndex from '../components/Landing/Index.vue'
import { appMeta } from '../meta'
definePageMeta({ layout: 'landing' })
useSeoMeta({ title: appMeta.seoHome.title, description: appMeta.seoHome.description })
</script>
