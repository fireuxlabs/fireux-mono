<!-- packages/extensions/fireux-projects/entities/Project/components/Collection.vue -->
<template>
  <UProgress v-if="!mounted || user === undefined" />
  <section v-else-if="user" aria-labelledby="my-projects">
    <h2 id="my-projects">My projects</h2>
    <UAlert v-if="error" color="error" title="Could not load your projects." />
    <UProgress v-else-if="!projects" />
    <UEmpty v-else-if="!projects.length" title="No projects yet" />
    <ul v-else>
      <li v-for="project in sorted" :key="project.id">
        <UButton
          :to="projectTo(project.id)"
          :label="project.name"
          color="neutral"
          variant="outline"
        />
      </li>
    </ul>
    <UAlert v-if="membershipError" color="error" title="Could not load your membership." />
    <ProjectCreate
      v-if="current?.participating && current.canCreate"
      :key="user.uid"
      :create-project="create"
      @created="navigateTo(projectTo($event))"
      :submitting="creating"
    />
  </section>
  <UEmpty v-else title="No projects available" />
</template>

<script setup lang="ts">
import { navigateTo } from '#app'
import { useProjectCollection } from '../composables/useProject'

defineProps<{ projectTo: (id: string) => string }>()
const { user } = useAuth()
const { current, error: membershipError } = useWorkspace()
const { projects, error, create, creating } = useProjectCollection()
const sorted = computed(() =>
  projects.value?.toSorted((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id))
)
const mounted = ref(false)
onMounted(() => { mounted.value = true })
</script>
