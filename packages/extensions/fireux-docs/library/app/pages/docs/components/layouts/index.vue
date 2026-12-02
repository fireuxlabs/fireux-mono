<template>
  <UPage>
    <UPageHeader title="System layouts" />
    <UPageBody>
      <div class="layout-previews">
        <section v-for="layout in layouts" :key="layout">
          <h2>
            <ULink :to="`/docs/components/layouts/preview/${layout.toLowerCase()}`">{{ layout }}</ULink>
          </h2>
          <iframe
            :src="`/docs/components/layouts/preview/${layout.toLowerCase()}`"
            :title="`${layout} layout preview`"
          />
        </section>
      </div>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'library' })
useHead({ title: 'System layouts' })

const layouts = ['Default', 'Workspace', 'Docs']
</script>

<style scoped>
.layout-previews {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  gap: calc(var(--spacing) * 4);
}

.layout-previews h2 {
  margin-block-end: calc(var(--spacing) * 2);
  font-weight: 600;
}

.layout-previews iframe {
  width: 100%;
  height: 26rem;
  border: 1px solid var(--ui-border);
  border-radius: var(--ui-radius);
}
</style>
