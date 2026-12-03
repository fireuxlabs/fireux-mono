<!-- packages/extensions/fireux-kitchens/app/components/Kitchen/Collection.vue -->
<template>
  <section v-if="user" :aria-label="showHeading ? 'My kitchens' : undefined">
    <h2 v-if="showHeading">My kitchens</h2>
    <ul v-if="kitchens?.length">
      <li v-for="kitchen in kitchens" :key="kitchen.id">
        <UButton
          :to="openKitchen ? undefined : `/kitchens/${encodeURIComponent(kitchen.id)}`"
          :label="kitchen.name"
          color="neutral"
          variant="outline"
          @click="openKitchen?.(kitchen.id)"
        />
      </li>
    </ul>
    <slot name="inspection" :response="data" />
    <KitchenCreate v-if="creationEnabled && (!openKitchen || kitchens)" :key="user.uid" @created="addKitchen" />
  </section>
  <UButton v-else-if="ready && signInTo" :to="signInTo" label="Sign in" />
</template>

<script setup lang="ts">
import type { InternalApi } from 'nitropack/types'

const props = withDefaults(defineProps<{
  creationEnabled: boolean
  showHeading?: boolean
  openKitchen?: (id: string) => void
  signInTo?: string
}>(), {
  showHeading: true,
})
type CreatedKitchen = InternalApi['/api/kitchen/create']['post']

const session = useAuth()
const ready = computed(() => session?.ready.value)
const user = computed(() => ready.value ? session?.user.value : null)
const { data } = useAuthRead('/api/kitchen/collection')
const created = shallowRef<CreatedKitchen[]>([])
const kitchens = computed(() => {
  if (!data.value && !created.value.length) return
  const byId = new Map(data.value?.map(kitchen => [kitchen.id, kitchen]))
  for (const kitchen of created.value) byId.set(kitchen.id, kitchen)
  return Array.from(byId.values()).sort((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id))
})

watch(user, () => { created.value = [] }, { flush: 'sync' })

function addKitchen(kitchen: CreatedKitchen) {
  if (props.openKitchen) {
    props.openKitchen(kitchen.id)
    return
  }
  created.value = [...created.value, kitchen]
}
</script>
