<!-- projects/misebox/friiites/app/pages/index.vue -->
<template>
  <TemplateOnePage :projection="projection" />
</template>

<script setup lang="ts">
import TemplateOnePage from 'fireux-misebox/runtime/components/TemplateOne/Page.vue'
import {
  createTemplateOneFixtureProjection,
  findLandingTemplateBrand,
} from 'fireux-misebox/runtime/content/template-one-fixtures'
import { metaContent } from '../meta'

definePageMeta({ layout: 'landing' })
useSeoMeta(metaContent.seo)

const kitchen = findLandingTemplateBrand(metaContent.app.id)!
const link = publishedMenuLink(useRuntimeConfig().public.menuUrl)
const menuHref = link?.split('/')[4] === kitchen.appProps.kitchenId ? link : undefined
const projection = createTemplateOneFixtureProjection({
  kitchen,
  flagshipItem: null,
  menu: { menuHref, menuActionLabel: 'Browse menu' },
  media: path => `/img/app/${path}`,
})
</script>
