<!-- packages/extensions/fireux-projects/entities/Project/components/Collection.vue -->
<template>
  <section v-if="accountId" aria-labelledby="my-projects">
    <h2 id="my-projects">My projects</h2>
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
const projects = computed(() =>
  read.data.value?.toSorted((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id))
)
</script>
