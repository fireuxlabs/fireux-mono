<template>
  <LayoutsWorkspace :title="title" :app-name="appName" :account-to="accountTo" :navigation="navigation">
    <slot />
    <template v-if="$slots.brand" #brand>
      <slot name="brand" />
    </template>
    <template v-if="$slots.entity" #entity>
      <slot name="entity" />
    </template>
    <template v-if="$slots.actions || (collectionTo && collectionLabel)" #actions>
      <slot name="actions">
        <UButton :to="collectionTo" :label="collectionLabel" color="neutral" variant="outline" />
      </slot>
    </template>
  </LayoutsWorkspace>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

defineProps<{
  title: string
  appName?: string
  accountTo?: string
  collectionTo?: string
  collectionLabel?: string
  navigation?: NavigationMenuItem[]
}>()
</script>
