<template>
  <section v-if="user" class="project-collection" aria-labelledby="my-projects">
    <h2 id="my-projects">My projects</h2>
    <UAlert v-if="error" color="error" variant="subtle" title="Could not load your projects." />
    <p v-if="!error && !projects" role="status">Loading projects…</p>
    <p v-if="projects && !projects.length">You haven’t created any projects yet.</p>
    <ul v-if="projects?.length" class="project-list">
      <li v-for="project in projects" :key="project.id">
        <UButton
          :to="`/projects/${encodeURIComponent(project.id)}`"
          :label="project.name"
          color="neutral"
          variant="outline"
        />
      </li>
    </ul>
    <ProjectCreate v-if="creationEnabled" :key="user.uid" @created="addProject" />
  </section>
  <p v-else-if="ready">Sign in to view your projects.</p>
</template>

<script setup lang="ts">
import type { InternalApi } from 'nitropack/types'

defineProps<{ creationEnabled: boolean }>()
type CreatedProject = InternalApi['/api/project/create']['post']

const session = useAuth()
const ready = computed(() => session?.ready.value)
const user = computed(() => ready.value ? session?.user.value : null)
const { data, error } = useAuthRead('/api/project/collection')
const created = shallowRef<CreatedProject[]>([])
const projects = computed(() => {
  if (!data.value && !created.value.length) return
  const byId = new Map(data.value?.map(project => [project.id, project]))
  for (const project of created.value) byId.set(project.id, project)
  return Array.from(byId.values()).sort((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id))
})

watch(user, () => { created.value = [] }, { flush: 'sync' })

function addProject(project: CreatedProject) {
  created.value = [...created.value, project]
}
</script>

<style scoped>
.project-collection, .project-list {
  display: grid;
  gap: calc(var(--spacing) * 3);
}
</style>
