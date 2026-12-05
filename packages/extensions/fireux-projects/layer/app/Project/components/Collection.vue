<!-- packages/extensions/fireux-projects/layer/app/Project/components/Collection.vue -->
<template>
  <section v-if="accountId" aria-labelledby="my-projects">
    <h2 id="my-projects">My projects</h2>
    <UButton
      v-if="selectedProject"
      :to="projectTo(selectedProject.id)"
      :label="`Resume ${selectedProject.name}`"
      color="neutral"
      variant="outline"
    />
    <ul v-if="projects?.length">
      <li v-for="project in projects" :key="project.id">
        <UButton
          :to="projectTo(project.id)"
          :label="project.name"
          color="neutral"
          variant="outline"
        />
      </li>
    </ul>
    <ProjectCreate
      v-if="creationEnabled"
      :key="accountId"
      :create-project="create"
      :submitting="creating"
      @vue:before-unmount="cancelCreation"
    />
  </section>
</template>

<script setup lang="ts">
defineProps<{ creationEnabled: boolean; projectTo: (id: string) => string }>()
const { read, accountId, create, creating, cancelCreation } = useProject()
const selection = useProjectSelection()
const projects = computed(() =>
  read.data.value?.toSorted((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id))
)
const selectedProject = computed(() => {
  const selected = selection.value
  if (selected && selected.uid === accountId.value) {
    return projects.value?.find(project => project.id === selected.id)
  }
})
</script>
