<!-- packages/extensions/fireux-projects/layer/app/Project/components/Collection.vue -->
<template>
  <section v-if="user" aria-labelledby="my-projects">
    <h2 id="my-projects">My projects</h2>
    <UButton
      v-if="selectedProject"
      :to="`/projects/${encodeURIComponent(selectedProject.id)}`"
      :label="`Resume ${selectedProject.name}`"
      color="neutral"
      variant="outline"
    />
    <ul v-if="projects?.length">
      <li v-for="project in projects" :key="project.id">
        <UButton
          :to="`/projects/${encodeURIComponent(project.id)}`"
          :label="project.name"
          color="neutral"
          variant="outline"
          @click="selectProject(project.id)"
        />
      </li>
    </ul>
    <ProjectCreate v-if="creationEnabled" :key="user.uid" @created="addProject" />
  </section>
</template>

<script setup lang="ts">
import type { InternalApi } from 'nitropack/types'

defineProps<{ creationEnabled: boolean }>()
type CreatedProject = InternalApi['/api/project/create']['post']

const session = useAuth()
const ready = computed(() => session?.ready.value)
const user = computed(() => ready.value ? session?.user.value : null)
const selection = useProjectSelection()
const { data } = useAuthRead('/api/project/collection')
const created = shallowRef<CreatedProject[]>([])
const projects = computed(() => {
  if (!data.value && !created.value.length) return
  const byId = new Map(data.value?.map(project => [project.id, project]))
  for (const project of created.value) byId.set(project.id, project)
  return Array.from(byId.values()).sort((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id))
})
const selectedProject = computed(() => {
  const selected = selection.value
  if (selected && selected.uid === user.value?.uid) {
    return projects.value?.find(project => project.id === selected.id)
  }
})

watch(user, () => { created.value = [] }, { flush: 'sync' })

function selectProject(id: string) {
  if (user.value) selection.value = { uid: user.value.uid, id }
}

function addProject(project: CreatedProject) {
  created.value = [...created.value, project]
}
</script>
