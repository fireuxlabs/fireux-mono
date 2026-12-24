<!-- projects/misebox/misebox-app/app/components/MenuStudio/Detail.vue -->
<template>
  <div>
    <ClientOnly>
      <KitchenMenuDetail v-if="editing" :key="editing" :menu-id="menuId" back-to="/menus" :public-link="publicMenuLink" />
      <div v-else class="space-y-5">
        <UButton to="/menus" label="Menu Studio" variant="link" color="neutral" icon="i-lucide-arrow-left" />
        <UProgress v-if="pending" aria-label="Opening Menu" />
        <KitchenMenuCustomer v-else-if="menu" :menu="menu" />
        <UEmpty v-else title="Menu unavailable" description="Check the link or sign in to manage your Menus.">
          <template #actions>
            <UButton label="Try again" @click="retry" />
            <UButton label="Account" variant="outline" to="/account" />
          </template>
        </UEmpty>
      </div>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ menuId: string }>()
const route = useRoute()
const { user } = useAuth()
const { entityId, current, error, refresh: acquire } = useWorkspace()
const resolvingWorkspace = computed(() => !!user.value && !current.value && !error.value)
const target = computed(() => route.query.kitchen)
const { data: resolved, status, refresh } = useAsyncData(
  () => JSON.stringify(['studio', props.menuId, target.value === undefined, target.value, entityId.value, resolvingWorkspace.value]),
  async (_app, { signal }) => {
    if (resolvingWorkspace.value) return {}
    let id = target.value
    // Legacy unqualified discovery links only. New links always identify the Kitchen.
    if (id === undefined) {
      const matches = (await $fetch('/api/public-menu', { signal })).filter(card => card.id === props.menuId)
      if (matches.length === 1) id = matches[0]?.kitchenId
    }
    if (typeof id !== 'string' || !id || id === '.' || id === '..') return {}
    if (id === entityId.value) return { id }
    const menu = await $fetch(`/api/public-menu/${encodeURIComponent(id)}/${encodeURIComponent(props.menuId)}` as const, { signal })
    return { id, menu }
  }, { server: false, deep: false },
)
const pending = computed(() => resolvingWorkspace.value || status.value === 'pending')
const editing = computed(() => !pending.value && entityId.value && entityId.value === resolved.value?.id
  ? JSON.stringify([user.value?.uid, entityId.value]) : undefined)
const menu = computed(() => resolved.value?.menu)
async function retry() {
  if (error.value) await acquire()
  await refresh()
}
useHead({ title: 'Menu Studio · Misebox' })
</script>
