<!-- packages/core/fireux-core/app/components/FirePhoto.vue -->
<template>
  <img
    v-if="source && !failed"
    :key="source"
    ref="photo"
    class="photo"
    :src="source"
    :alt="alt"
    width="720"
    height="720"
    referrerpolicy="no-referrer"
    @error="failed = true"
  >
  <div v-else class="photo photo-placeholder" aria-hidden="true">
    <UIcon name="i-lucide-image" size="32" />
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{ src?: string; alt?: string }>(), { alt: '' })
const source = computed(() => props.src?.trim())
const failed = ref(false)
const photo = useTemplateRef<HTMLImageElement>('photo')

watch(source, () => { failed.value = false })

onMounted(() => {
  const image = photo.value
  if (image?.complete && image.naturalWidth === 0) failed.value = true
})
</script>
