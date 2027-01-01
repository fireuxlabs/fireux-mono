<!-- projects/misebox/misebox-app/app/pages/docs/components/presentation.vue -->
<template>
  <UPage>
    <UPageHeader
      title="Kitchen presentation"
      description="Explore the Kitchen’s identity, catalogue and menus. Items and menus require Kitchen access."
    />
    <UPageBody>
      <MiseboxPresentation
        v-if="kitchen?.id === kitchenId"
        :key="user?.uid"
        :identity="{ name: kitchen.name, avatar: { icon: 'i-lucide-chef-hat' } }"
        :links="links"
      >
        <UPageHeader v-if="route.query.view === 'identity'" class="record-summary" :description="kitchen.description">
          <template #title><KitchenPill :kitchen="kitchen" /></template>
        </UPageHeader>
        <template v-else-if="showMenus && menuId">
          <UButton :to="links['/workspace/menus']" color="neutral" variant="ghost" icon="i-lucide-arrow-left" label="Menus" />
          <KitchenMenuDetail :key="menuId" :kitchen-id="kitchenId" :id="menuId" />
        </template>
        <template v-else>
          <KitchenMenuWorkspaceList
            v-if="showMenus"
            contained
            :kitchen-id="kitchenId"
            :menus="menus"
            :menu-to="id => ({ path: route.path, query: { view: 'menus', menu: id } })"
          />
          <KitchenItemWorkspaceList v-else :kitchen-id="kitchenId" :items="items" />
          <ClientOnly v-if="!(showMenus ? menus : items)?.length">
            <UProgress v-if="status === 'pending'" aria-label="Loading Kitchen records" />
            <UEmpty v-else-if="status === 'idle'" title="Sign in with Kitchen access" />
            <UEmpty v-else-if="status === 'error'" title="Unavailable for this account" />
            <UEmpty v-else :title="showMenus ? 'No menus yet' : 'No items yet'" />
          </ClientOnly>
        </template>
      </MiseboxPresentation>
      <UEmpty v-else-if="error" title="Kitchen unavailable">
        <template #actions>
          <UButton color="neutral" label="Try again" @click="refresh()" />
        </template>
      </UEmpty>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import MiseboxPresentation from 'fireux-misebox/workspace/Presentation.vue'

definePageMeta({ layout: 'docs' })
useHead({ title: 'Kitchen presentation · Misebox Components' })

if (import.meta.server) {
  useResponseHeader('Cache-Control').value = 'private, no-store'
  const { firebaseClient } = useRuntimeConfig().public
  if (firebaseClient) firebaseClient.anonymous = false
}

const kitchenId = 'ChIJ08WSgYSjj0cRD6oE3RwUFk0'
const { data: kitchen, error, refresh } = await useKitchen().read(kitchenId)

const { user } = useAuth()
const route = useRoute()
const menuId = computed(() => typeof route.query.menu === 'string' ? route.query.menu : '')
const identity = `${route.path}?view=identity`
const links = {
  '/workspace': identity,
  '/workspace/identity': identity,
  '/workspace/items': route.path,
  '/workspace/menus': `${route.path}?view=menus`,
}

const showMenus = computed(() => route.query.view === 'menus')
const parent = computed(() => kitchen.value?.id === kitchenId ? kitchenId : undefined)
const { data: items, status: itemsStatus } = useItem(() =>
  !showMenus.value && route.query.view !== 'identity' ? parent.value : undefined).read()
const { data: menus, status: menusStatus } = useMenu(() =>
  showMenus.value && !menuId.value ? parent.value : undefined).read()
const status = computed(() => showMenus.value ? menusStatus.value : itemsStatus.value)
</script>
