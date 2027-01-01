<!-- packages/extensions/fireux-kitchens/entities/Item/components/Photo.vue -->
<template>
  <UFormField label="Item photo" hint="Private" :error="error">
    <div class="portrait">
      <canvas v-if="source" ref="preview" :width="width" :height="height" aria-label="Photo crop preview" />
      <FirePhoto v-else-if="item.image && !removing" :src="item.image" :alt="item.name" />
      <UAvatar v-else :alt="item.name" size="3xl" class="record-monogram" />
      <div class="controls">
        <small>{{ width }} × {{ height }} · 4:5 portrait</small>
        <UFileUpload v-slot="{ open }" v-model="file" accept="image/jpeg,image/png,image/webp"
          :preview="false" :dropzone="false" :disabled="disabled" @reject="reject">
          <UButton type="button" color="neutral" variant="outline" size="xl" icon="i-lucide-image"
            :label="item.image || file ? 'Replace photo' : 'Add photo'" :disabled="disabled" @click="open()" />
        </UFileUpload>
        <UButton v-if="file || error || removing" type="button" color="neutral" variant="ghost"
          label="Undo" :disabled="disabled" @click="reset" />
        <UButton v-else-if="item.image" type="button" color="neutral" variant="ghost"
          label="Remove photo" :disabled="disabled" @click="removing = true" />
      </div>
    </div>
    <label v-if="source && source.width * height !== source.height * width" class="crop">
      Crop position
      <input v-model.number="position" type="range" min="0" max="100" :disabled="disabled">
    </label>
  </UFormField>
</template>

<script setup lang="ts">
import { itemPortrait, type ItemRead, type ItemUpdate } from '../shared/item.model'

const props = defineProps<{ item: ItemRead; disabled: boolean }>()
const { width, height } = itemPortrait
const expected = props.item.imageRevision ?? props.item.image ?? null
const file = shallowRef<File>()
const source = shallowRef<ImageBitmap>()
const preview = useTemplateRef('preview')
const position = ref(50)
const removing = ref(false)
const error = ref('')

function reset() {
  file.value = undefined
  removing.value = false
  error.value = ''
}

function reject() {
  reset()
  error.value = 'Choose a JPEG, PNG or WebP photo up to 12 MB.'
}

watch(file, async (value, _, onCleanup) => {
  source.value = undefined
  if (!value) return
  removing.value = false
  error.value = ''
  position.value = 50
  if (value.size > 12 * 1024 * 1024) return reject()
  let stale = false
  onCleanup(() => {
    stale = true
    source.value?.close()
  })
  const bitmap = await createImageBitmap(value).catch(() => null)
  if (stale) return bitmap?.close()
  if (!bitmap) return reject()
  source.value = bitmap
})

watchEffect(() => {
  const image = source.value
  const context = preview.value?.getContext('2d')
  if (!image || !context) return
  const scale = Math.max(width / image.width, height / image.height)
  const x = (width - image.width * scale) * position.value / 100
  const y = (height - image.height * scale) * position.value / 100
  context.clearRect(0, 0, width, height)
  context.drawImage(image, x, y, image.width * scale, image.height * scale)
})

function change(): ItemUpdate['photo'] {
  if (removing.value) return { expected, png: null }
  if (source.value && preview.value) return { expected, png: preview.value.toDataURL('image/png').split(',')[1]! }
}
const dirty = computed(() => removing.value || !!source.value)
const pending = computed(() => !!file.value && !source.value)
defineExpose({ change, dirty, pending })
</script>

<style scoped>
.portrait { display: flex; align-items: center; gap: 1rem; }
.portrait :is(canvas, .photo) { width: 6.5rem; height: auto; aspect-ratio: 4 / 5; object-fit: cover; border-radius: var(--ui-radius); }
.controls { display: grid; justify-items: start; gap: .375rem; }
small { color: var(--ui-text-toned); }
.crop { display: grid; margin-top: .5rem; }
input { accent-color: var(--ui-primary); height: 2rem; }
</style>
