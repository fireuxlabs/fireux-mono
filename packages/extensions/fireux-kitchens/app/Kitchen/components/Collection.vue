<!-- packages/extensions/fireux-kitchens/app/Kitchen/components/Collection.vue -->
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
    <KitchenCreate
      v-if="creationEnabled && (!openKitchen || kitchens)"
      :key="user.uid"
      :create="create"
      :submitting="creating"
      @created="openKitchen?.($event)"
      @vue:before-unmount="cancelCreation"
    />
  </section>
  <UButton v-else-if="ready && signInTo" :to="signInTo" label="Sign in" />
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  creationEnabled: boolean
  showHeading?: boolean
  openKitchen?: (id: string) => void
  signInTo?: string
}>(), {
  showHeading: true,
})
const session = useAuth()
const ready = computed(() => session?.ready.value)
const user = computed(() => ready.value ? session?.user.value : null)
const { data, create, creating, cancelCreation } = useKitchen()
const kitchens = computed(() => data.value?.toSorted((a, b) =>
  a.name.localeCompare(b.name) || a.id.localeCompare(b.id),
))
</script>
