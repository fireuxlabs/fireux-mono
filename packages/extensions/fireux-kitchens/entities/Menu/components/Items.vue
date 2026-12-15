<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Items.vue -->
<template>
  <section class="menu-detail-section">
    <UPageBody>
      <h3 class="title">Sections</h3>
      <UFieldGroup>
        <UInput v-model="name" placeholder="Section name" aria-label="Section name" :maxlength="80" :disabled="busy" @keyup.enter="createSection" />
        <UButton label="Add section" icon="i-lucide-plus" :disabled="busy || !name.trim()" @click="createSection" />
      </UFieldGroup>
      <UButton to="/workspace/items" label="Item catalogue" variant="link" trailing-icon="i-lucide-arrow-up-right" />
      <p v-if="automatic">Items appear here automatically by category.</p>
      <KitchenMenuItemPicker
        v-else
        :catalogue="catalogue"
        :failed="catalogueFailed"
        :placements="placements"
        :busy="busy"
        :save="save"
      />
      <UAlert v-if="error" color="error" :title="error" />
      <p v-if="!placements.length">No Items on this Menu yet.</p>
      <UButton
        v-if="catalogue && kitchen && !kitchen.currency"
        to="/workspace/identity"
        variant="link"
        label="Set Kitchen currency to price Items"
      />
      <UCard
        v-for="({ section, items }, position) in groups"
        :id="'section-' + (section?.id ?? 'unassigned')"
        :key="section?.id ?? ''"
      >
        <template #header>
          <UPageHeader :as="{ title: 'h4' }" :title="section?.name ?? 'Unassigned'" :headline="items.length === 1 ? '1 Item' : items.length + ' Items'">
            <template v-if="section" #links>
              <UFieldGroup>
                <UButton icon="i-lucide-arrow-up" aria-label="Move section up" variant="soft" :disabled="busy || !position" @click="save({ action: 'moveSection', sectionId: section.id, direction: 'up' })" />
                <UButton icon="i-lucide-arrow-down" aria-label="Move section down" variant="soft" :disabled="busy || position === groups.length - 2" @click="save({ action: 'moveSection', sectionId: section.id, direction: 'down' })" />
                <UButton icon="i-lucide-pencil" label="Edit section" variant="outline" :disabled="busy" @click="editing = { ...section }" />
              </UFieldGroup>
            </template>
          </UPageHeader>
          <template v-if="editing && editing.id === section?.id">
            <UFieldGroup>
              <UInput v-model="editing.name" aria-label="Rename section" :maxlength="80" :disabled="busy" />
              <UButton label="Rename" :disabled="busy || !editing.name.trim()" @click="editSection('renameSection')" />
              <UButton aria-label="Cancel" icon="i-lucide-x" color="neutral" :disabled="busy" @click="editing = undefined" />
            </UFieldGroup>
            <p>Removing this section moves its Items to Unassigned and keeps their prices.</p>
            <UButton label="Remove section" color="error" variant="ghost" :disabled="busy" @click="editSection('removeSection')" />
          </template>
        </template>
        <p v-if="!items.length">{{ section ? 'Choose this section from an Item’s list.' : 'New Items appear here.' }}</p>
        <UPageList v-else divide>
          <KitchenMenuPlacement
            v-for="(placement, index) in items"
            :key="placement.item_id"
            :choices="choices"
            :item="catalogueById.get(placement.item_id)"
            :placement="placement"
            :automatic="automatic"
            :first="index === 0"
            :last="index === items.length - 1"
            :currency="kitchen?.currency"
            :busy="busy"
            :save="save"
          />
        </UPageList>
      </UCard>
    </UPageBody>
  </section>
</template>

<script setup lang="ts">
import type { KitchenItem } from '../../Kitchen/records/Item/shared/item.model'
import { menuGroups } from '../shared/sections'
import type { MenuChanges, MenuPlacement, MenuSection } from '../shared/menu.model'

const props = defineProps<{
  automatic: boolean
  catalogue?: KitchenItem[]
  catalogueFailed: boolean
  placements: MenuPlacement[]
  sections?: MenuSection[]
  busy: boolean
  update: (changes: MenuChanges, signal: AbortSignal) => Promise<void>
}>()

const { kitchenDetail: { data: kitchen } } = useKitchenWorkspace()
const toast = useToast()
const error = ref('')
const catalogueById = computed(() => new Map(props.catalogue?.map(item => [item.id, item])))
const groups = computed(() => menuGroups({ sections: props.sections, items: props.placements }))
const choices = computed(() => groups.value.map(({ section }) => ({
  label: section?.name ?? 'Unassigned', value: section?.id ?? 'unassigned',
})))
const name = ref('')
const editing = ref<MenuSection>()

async function createSection() {
  if (name.value.trim() && await save({ action: 'createSection', name: name.value })) name.value = ''
}

async function editSection(action: 'renameSection' | 'removeSection') {
  if (!editing.value) return
  const { id: sectionId, name } = editing.value
  if (await save(action === 'renameSection' ? { action, sectionId, name } : { action, sectionId })) {
    editing.value = undefined
  }
}

let request: AbortController | undefined

onScopeDispose(() => request?.abort())

async function save(changes: MenuChanges) {
  if (props.busy || request) return false
  const controller = new AbortController()
  request = controller
  error.value = ''
  try {
    await props.update(changes, controller.signal)
    if (!controller.signal.aborted)
      toast.add({ id: 'menu-saved', title: 'Menu saved', duration: 1800 })
    return !controller.signal.aborted
  } catch (cause) {
    if (!controller.signal.aborted) {
      const response = cause as { statusCode?: number; statusMessage?: string }
      error.value =
        ([400, 409].includes(response.statusCode ?? 0) &&
          response.statusMessage) ||
        'Could not save the Menu.'
    }
    return false
  } finally {
    request = undefined
  }
}
</script>
