<!-- packages/extensions/fireux-projects/entities/Project/components/Collection.vue -->
<template>
  <UProgress v-if="!mounted || !ready" />
  <section v-else-if="user" aria-labelledby="my-projects">
    <h2 id="my-projects">My projects</h2>
    <UAlert v-if="error" color="error" title="Could not load your projects." />
    <UProgress v-else-if="!projects" />
    <UEmpty v-else-if="!projects.length" title="No projects yet" />
    <ul v-else>
      <li v-for="project in projects" :key="project.id">
        <UButton
          :to="projectTo(project.id)"
          :label="project.name"
          color="neutral"
          variant="outline"
        />
      </li>
    </ul>
    <UButton v-if="current?.participating === false" to="/workspace" label="Open Workspace" />
    <UAlert v-else-if="membershipError" color="error" title="Could not load your membership." />
    <ProjectCreate
      v-if="current?.participating"
      :key="user.uid"
      :create-project="create"
      @created="navigateTo(projectTo($event))"
      :submitting="creating"
    />
  </section>
  <UEmpty v-else title="Open your Workspace to get started">
    <template #actions><UButton to="/workspace" label="Open Workspace" /></template>
  </UEmpty>
</template>

<script setup lang="ts">
import { navigateTo } from '#app'

defineProps<{ projectTo: (id: string) => string }>()
const { user, ready } = useAuth()
const { current, error: membershipError } = useWorkspace()
const projectCollection = useProject().collection()
const { data, error, create, creating } = projectCollection
const projects = computed(() =>
  data.value?.toSorted((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id))
)
const mounted = ref(false)
onMounted(() => { mounted.value = true })
</script>
