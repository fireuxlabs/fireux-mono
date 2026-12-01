<template>
  <template v-if="kitchen">
    <KitchenEdit
      v-if="editing"
      :kitchen="kitchen"
      :editing-available="kitchen.editingAvailable"
      @saved="applyChanges"
      @cancel="editing = false"
    />
    <KitchenDetailCard v-else :kitchen="kitchen">
      <template v-if="showEditor || kitchen.editingAvailable" #actions>
        <UButton label="Edit Kitchen" color="neutral" variant="outline" @click="editing = true" />
      </template>
    </KitchenDetailCard>
  </template>
  <UAlert v-else-if="error" color="error" variant="subtle" :title="message" />
  <p v-else-if="user" role="status">Loading kitchen…</p>
  <p v-else-if="ready">Sign in to open this kitchen.</p>
</template>

<script setup lang="ts">
import type { InternalApi } from 'nitropack/types'

type KitchenChanges = InternalApi['/api/kitchen/:id/update']['patch']

const props = defineProps<{ id: string }>()
const session = useAuth()
const ready = computed(() => session?.ready.value)
const user = computed(() => ready.value ? session?.user.value : null)
const { data, error } = useAuthRead(`/api/kitchen/${encodeURIComponent(props.id)}/detail`)
const showEditor = import.meta.dev && useRuntimeConfig().public.fireux.appId === 'misebox-app'
const editing = ref(false)
const saved = shallowRef<KitchenChanges>()
const kitchen = computed(() => data.value ? { ...data.value, ...saved.value } : undefined)
watch(user, () => {
  editing.value = false
  saved.value = undefined
}, { flush: 'sync' })

function applyChanges(changes: KitchenChanges) {
  saved.value = { ...saved.value, ...changes }
  editing.value = false
}

const message = computed(() => error.value?.statusCode === 404
  ? 'Kitchen not found.'
  : 'Could not open this kitchen.')
</script>
