<!-- packages/extensions/fireux-workspace/app/components/Workspace/WorkingIndex.vue -->
<template>
  <section ref="page" class="workspace-page">
    <UPageHeader class="heading" :inert="locked" :as="{ title: contained ? 'h2' : 'h1' }">
      <template #title>
        {{ title }}
        <span v-if="records" class="count" aria-live="polite" aria-atomic="true">
          {{ term ? matches.length + ' of ' : '' }}{{ records.length }}
        </span>
      </template>
      <template #links>
        <slot name="actions">
          <UBadge v-if="records?.length" label="View only" color="neutral" variant="outline" />
        </slot>
      </template>
    </UPageHeader>
    <UInput v-if="searchText && !contained && records && (records.length || query)" ref="search" v-model="query"
      role="searchbox" :aria-label="searchLabel" :placeholder="searchLabel" icon="i-lucide-search"
      color="neutral" size="xl" :disabled="locked" @keydown.esc="clear">
      <template #trailing>
        <UButton v-if="query" icon="i-lucide-x" aria-label="Clear search" variant="ghost" color="neutral"
          :disabled="locked" @click="clear" />
      </template>
    </UInput>
    <div v-if="matches.length" class="index" :class="{ wide }">
      <UPageGrid class="catalogue" :inert="locked">
        <slot v-for="record in matches" :key="record.id" name="cell" :record="record"
          :selected="focused?.id === record.id" :select="() => select(record.id)" />
      </UPageGrid>
      <aside v-if="wide" aria-label="In focus">
        <h2>In focus</h2>
        <slot v-if="focused" name="focus" :record="focused" />
      </aside>
      <UDrawer
        v-else title="In focus" :close="!locked" :dismissible="!locked" :open="!!focused" :portal="!contained" :no-body-styles="contained"
        :ui="{ body: contained ? undefined : 'working-drawer-body' }"
        @update:open="!$event && (selected = undefined)"
      >
        <template #body>
          <slot v-if="focused" name="focus" :record="focused" />
        </template>
      </UDrawer>
    </div>
    <UEmpty v-else-if="records?.length" icon="i-lucide-search" title="No matches" description="Try a different search." />
    <slot v-else />
  </section>
</template>

<script setup lang="ts" generic="T extends { id: string }">
import type { RouteLocationRaw } from 'vue-router'

const props = defineProps<{
  title: string
  records?: readonly T[]
  openRecord?: (id: string) => RouteLocationRaw
  searchText?: (record: T) => string
  locked?: boolean
  contained?: boolean
}>()

const page = useTemplateRef('page')
const search = useTemplateRef('search')
const searchLabel = computed(() => 'Search ' + props.title.toLowerCase())
const query = ref('')
const term = computed(() => query.value.trim().toLowerCase())
const matches = computed(() => {
  const { records = [], searchText } = props
  return term.value && searchText ? records.filter(record => searchText(record).toLowerCase().includes(term.value)) : records
})

function clear() {
  query.value = ''
  search.value?.inputRef?.focus()
}

const width = ref(0)
// Keep an active editor mounted in its current slot until Save or Cancel.
const wide = computed<boolean>(previous => props.locked ? !!previous : width.value >= 720)
const selected = ref<string>()
const focused = computed(() => matches.value.find(item => item.id === selected.value) ?? (wide.value ? matches.value[0] : undefined))

onMounted(() => {
  const observer = new ResizeObserver(([entry]) => { width.value = entry?.contentRect.width ?? 0 })
  if (page.value) observer.observe(page.value)
  onBeforeUnmount(() => observer.disconnect())
})

function select(id: string) {
  if (selected.value === id && props.openRecord) return navigateTo(props.openRecord(id))
  selected.value = id
}
</script>

<style scoped>
.workspace-page { container-type: inline-size; display: grid; grid-template-columns: minmax(0, 1fr); max-inline-size: 62rem; margin-inline: auto; gap: 1rem; }
.heading { padding-block: .5rem; border: none; }
.heading :deep([data-slot="wrapper"]) {
  flex-flow: row wrap;
  align-items: center;
  justify-content: space-between;
}
.heading :deep([data-slot="title"]) { font-size: var(--text-3xl); }
.index { display: grid; gap: 1.5rem; align-items: start; }
.wide { grid-template-columns: minmax(0, 1fr) clamp(18rem, 36cqi, 21rem); }
@container (width < 720px) {
  .wide:has(.catalogue[inert]) { grid-template-columns: minmax(0, 1fr); }
  .wide .catalogue[inert] { display: none; }
}
.catalogue { grid-template-columns: minmax(0, 1fr); gap: .875rem; }
.count { font-size: var(--text-lg); color: var(--ui-text-toned); font-weight: 500; letter-spacing: normal; }
aside {
  position: sticky;
  top: 1rem;
  max-height: calc(100dvh - 7rem);
  overflow-y: auto;
}
aside h2 { font-weight: 600; font-size: var(--text-lg); margin-bottom: .75rem; }
</style>
