<template>
  <UCard>
    <template #header>
      <UAvatar v-if="kitchen.logo_image || kitchen.image_url" :src="kitchen.logo_image || kitchen.image_url" :alt="kitchen.name" size="lg" />
      <h2>{{ kitchen.name }}</h2>
    </template>
    <p v-if="kitchen.description">{{ kitchen.description }}</p>
    <dl v-if="kitchen.slug || kitchen.currency || kitchen.visible !== undefined">
      <dt v-if="kitchen.slug">Slug</dt>
      <dd v-if="kitchen.slug">{{ kitchen.slug }}</dd>
      <dt v-if="kitchen.currency">Currency</dt>
      <dd v-if="kitchen.currency">{{ kitchen.currency }}</dd>
      <dt v-if="kitchen.visible !== undefined">Visibility</dt>
      <dd v-if="kitchen.visible !== undefined">{{ kitchen.visible ? 'Visible' : 'Hidden' }}</dd>
    </dl>
    <template v-if="$slots.actions" #footer>
      <slot name="actions" />
    </template>
  </UCard>
</template>

<script setup lang="ts">
defineProps<{ kitchen: { name: string; description?: string; slug?: string; currency?: string; visible?: boolean; logo_image?: string; image_url?: string } }>()
</script>
