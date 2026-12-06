<!-- packages/extensions/fireux-kitchens/app/Menu/components/Collection.vue -->
<template>
  <UForm v-if="kitchen?.editingAvailable" :state="form" :disabled="creating" @submit="createDraft">
    <UFormField label="Menu name" name="name" required>
      <UInput v-model="form.name" maxlength="80" />
    </UFormField>
    <UButton label="Create draft" type="submit" :disabled="!form.name.trim()" :loading="creating" />
  </UForm>

  <UAlert v-if="error" color="error" :description="error" />
  <UEmpty v-if="menus && !menus.rows.length" title="No Menus yet" />
  <template v-if="menus">
    <UPageCard
      v-for="menu in menus.rows"
      :key="menu.id"
      :title="menu.name"
      :description="menu.format && formats[menu.format]"
      :to="menu.nativeMenu && kitchen?.editingAvailable ? menuTo(menu.id) : undefined"
    >
      <UBadge v-if="menu.status" :color="menu.status === 'published' ? 'success' : 'neutral'" variant="subtle">
        {{ menu.nativeMenu && menu.status === 'draft' ? 'Private draft' : statuses[menu.status] }}
      </UBadge>
    </UPageCard>
    <p v-if="menus.truncated">Showing the first 50 Menus.</p>
  </template>
</template>

<script setup lang="ts">
const props = defineProps<{ id?: string; basePath: string }>()
const { kitchen: { data: kitchen }, capabilities } = useKitchenWorkspace(props.id)
const { data: menus, create, creating } = capabilities.menus.collection()
const router = useRouter()
const form = reactive({ name: '' })
const error = ref('')

const formats = { document: 'Document menu', interactive: 'Interactive menu' }
const statuses = { draft: 'Draft', published: 'Published', archived: 'Archived' }

function menuTo(id: string) {
  return `${props.basePath.replace(/\/$/, '')}/${encodeURIComponent(id)}`
}

async function createDraft() {
  if (!form.name.trim() || creating.value) return
  error.value = ''
  try {
    const draft = await create(form.name)
    if (draft) {
      form.name = ''
      await router.push(menuTo(draft.id))
    }
  } catch {
    error.value = 'Could not create the Menu draft.'
  }
}
</script>
