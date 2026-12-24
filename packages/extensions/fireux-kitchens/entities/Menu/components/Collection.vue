<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Collection.vue -->
<template>
  <section class="workspace-page" aria-labelledby="menus-title">
    <header class="workspace-heading" :class="{ studio: standalone }">
      <div>
        <h1 id="menus-title" class="title">{{ standalone ? 'Menu Studio' : 'Menus' }}</h1>
        <p v-if="standalone" class="description mt-3">Turn a PDF or photo into a Menu, or start from scratch. Preview it as a guest and sign in when you’re ready to publish.</p>
      </div>
      <ClientOnly>
        <div v-if="menuList || (standalone && (eligible || preparing))" class="workspace-actions">
          <UButton :label="standalone ? 'Create Menu' : 'New Menu'" icon="i-lucide-plus" color="neutral"
            :disabled="preparing" @click="action = 'create'" />
          <UButton :label="standalone ? 'Upload Menu' : 'Import Menu'" icon="i-lucide-upload" variant="outline"
            color="neutral" :disabled="preparing" @click="action = 'upload'" />
        </div>
        <UButton v-else-if="standalone && !user" to="/account" label="Sign in to create a Menu" />
      </ClientOnly>
    </header>
    <UModal :open="!!action" :title="saved ? 'Menu ready' : action === 'create' ? 'New Menu' : 'Upload Menu'"
      :dismissible="canClose" :close="canClose"
      @update:open="!$event && close()">
      <template #body>
        <div v-if="saved" class="workspace-form">
          <p v-if="saved.existing" role="status">Already imported. Open the saved Menu below.</p>
          <UButton label="View Menu" block :to="destination(saved.id)" />
        </div>
        <KitchenMenuForm v-else-if="action === 'create'" :submit="createMenu" @close="close" />
        <KitchenMenuImport v-else-if="action === 'upload' && menuList && kitchen?.identity?.currency && !preparing && !failed"
          :currency="kitchen.identity.currency" :submit="importMenu" @imported="saved = $event" />
        <div v-else-if="action === 'upload'" class="workspace-form">
          <p>Choose a currency for your Menus before uploading. Once saved, it cannot be changed.</p>
          <CurrencySelect v-model="currency" aria-label="Menu currency" :disabled="preparing" />
          <UButton label="Save and continue" :disabled="!currency" :loading="preparing" @click="prepareUpload" />
          <p v-if="failed" role="alert">Could not start the upload. Please try again.</p>
        </div>
      </template>
    </UModal>
    <ClientOnly>
      <div v-if="standalone" class="workspace-heading">
        <h2 class="text-2xl font-semibold tracking-tight">{{ kitchen ? 'Your Menus' : 'Your account' }}</h2>
        <UserPill />
      </div>
      <UAlert v-if="error || (standalone && (membershipError || kitchenError))" color="error" title="Could not load Menus">
        <template #actions>
          <UButton label="Try again" color="neutral" @click="membershipError ? acquire() : kitchenError ? reload() : refresh()" />
        </template>
      </UAlert>
      <UProgress v-else-if="status === 'pending'" aria-label="Loading Menus" />
      <p v-else-if="standalone && current && !eligible && !entityId" class="text-muted">Menu creation is unavailable for this account.</p>
      <UEmpty v-else-if="!standalone && menuList?.length === 0" title="No Menus yet" />
      <UPageGrid v-else-if="covers.length" class="covers">
        <ULink v-for="menu in covers" :key="menu.id" raw class="min-w-0 rounded-md focus-visible:outline-2" :to="destination(menu.id)">
          <KitchenMenuCard :menu="menu" />
        </ULink>
      </UPageGrid>
    </ClientOnly>
  </section>
</template>

<script setup lang="ts">
import { menuLink, studioLink } from '../shared/link'
import type { Menu } from '../shared/menu.model'

const props = defineProps<{ standalone?: boolean }>()
const { user } = useAuth()
const { entityId, current, refresh: acquire, error: membershipError } = useWorkspace()
const { menus, kitchen, create: provision, update, error: kitchenError, refresh: reload } = useKitchenWorkspace()
const { data: menuList, status, error, refresh, create, importMenu, creating } = menus.collection()
const eligible = computed(() => current.value?.canCreate && !current.value.myWorkspaces.length)
const covers = computed(() => [...(menuList.value ?? [])].sort((a, b) =>
  Number(b.published) - Number(a.published) || Number(!!b.itemCount) - Number(!!a.itemCount)))
const action = ref<'create' | 'upload'>()
const saved = ref<{ id: string; existing?: boolean }>()
const preparing = ref(false)
const canClose = computed(() => !creating.value && !preparing.value && (action.value === 'upload' || !!saved.value))
const failed = ref(false)
const currency = ref<string>()
let controller = new AbortController()
onScopeDispose(() => controller.abort())
watch([() => user.value?.uid, entityId], ([uid, id], [previous, priorId]) => {
  if (preparing.value && uid === previous && !priorId && id) return
  controller.abort()
  controller = new AbortController()
  close()
}, { flush: 'sync' })

function destination(id: string) {
  return props.standalone && entityId.value ? studioLink(id, entityId.value) : menuLink(id)
}

function close() {
  action.value = undefined
  if (saved.value && entityId.value) void refresh()
  saved.value = undefined
  failed.value = false
  currency.value = undefined
}

async function prepare(signal: AbortSignal) {
  if (membershipError.value) {
    await acquire()
    if (signal.aborted || !current.value) throw new Error()
    await nextTick()
  }
  if (!entityId.value) {
    if (!props.standalone || !eligible.value || !await provision(signal)) throw new Error()
    await acquire()
    if (signal.aborted || !entityId.value) throw new Error()
    await nextTick()
  }
  if (!menuList.value) await refresh()
  if (signal.aborted || !menuList.value) throw new Error()
}

async function prepareUpload() {
  if (preparing.value || !currency.value) return
  const { signal } = controller
  preparing.value = true
  failed.value = false
  try {
    await prepare(signal)
    if (!kitchen.value) await reload()
    if (signal.aborted) return
    if (!kitchen.value?.identity?.currency) await update({ currency: currency.value }, signal)
    if (kitchen.value?.identity?.currency !== currency.value) throw new Error()
  } catch {
    if (!signal.aborted) failed.value = true
  } finally {
    preparing.value = false
  }
}

async function createMenu(fields: Pick<Menu, 'name' | 'description'>) {
  const { signal } = controller
  preparing.value = true
  try {
    await prepare(signal)
    const menu = await create(fields)
    if (!menu || signal.aborted) return false
    // A failed navigation must never invite a second POST for the saved draft.
    try {
      if (await navigateTo(destination(menu.id)) === undefined) return true
    } catch {
      // Keep the same View Menu action as a completed upload.
    }
    if (!signal.aborted) saved.value = menu
    return false
  } finally {
    preparing.value = false
  }
}
</script>

<style scoped>
.studio { padding: clamp(1.5rem, 5vw, 4rem); border-radius: var(--ui-radius); background: var(--ui-bg-muted); }
.covers { grid-template-columns: repeat(auto-fill, minmax(min(100%, 15rem), 1fr)); gap: 1.25rem; }
</style>
