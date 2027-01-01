<!-- packages/extensions/fireux-workspace/app/components/Workspace/Shell.vue -->
<template>
  <UDashboardGroup unit="rem" :persistent="!links">
    <UDashboardSidebar
      class="workspace-sidebar"
      :default-size="17"
      :menu="links && { portal: false, modal: false }"
      :toggle="{ size: 'xl' }"
      :ui="{ content: 'workspace-sidebar', toggle: styles.toggle }"
    >
      <template #header>
        <NuxtLink class="workspace-brand" :to="home"><AppWordmark /></NuxtLink>
      </template>
      <WorkspaceNavigation :links="links" />
      <template v-if="identity" #footer>
        <UUser
          :to="home"
          :name="identity.name"
          :avatar="{ ...identity.avatar, alt: '' }"
          :ui="{ root: styles.current, name: styles.name }"
        />
      </template>
    </UDashboardSidebar>
    <UDashboardPanel :ui="{ body: styles.canvas }">
      <template #header>
        <UDashboardNavbar :as="{ title: 'div' }" :toggle="{ size: 'xl' }" :ui="{ toggle: styles.toggle, title: styles.title }">
          <template #title>
            <span class="workspace-title">Workspace</span>
            <NuxtLink :to="home" class="workspace-brand workspace-mobile"><AppWordmark /></NuxtLink>
          </template>
          <template v-if="identity" #trailing>
            <UButton
              class="workspace-context"
              :to="links ? home : `${home}/overview`"
              :label="identity.name"
              :aria-label="links ? identity.name : `${identity.name} – Workspace overview`"
              :title="identity.name"
              color="neutral" variant="soft"
            />
          </template>
          <template v-if="$slots.account" #right>
            <div class="workspace-account"><slot name="account" /></div>
          </template>
        </UDashboardNavbar>
      </template>
      <template #body><component :is="links ? 'div' : 'main'"><slot /></component></template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>

<script setup lang="ts">
const props = defineProps<{
  identity?: { name: string; avatar: { icon: string } }
  links?: Record<string, string> & { '/workspace': string }
}>()

const { home: workspaceHome } = useWorkspaceRoute()
const home = computed(() => props.links?.['/workspace'] ?? workspaceHome.value)
</script>

<style module="styles">
.canvas {
  background: color-mix(in srgb, var(--ui-bg-muted) 65%, var(--ui-bg));
}

.title {
  min-inline-size: min(21vw, 5.5rem);
}

.toggle {
  justify-content: center;
  min-inline-size: calc(11 * var(--spacing));
  min-block-size: calc(11 * var(--spacing));
}

.current {
  inline-size: 100%;
  min-inline-size: 0;
  padding: calc(3 * var(--spacing));
  margin-block-end: max(env(safe-area-inset-bottom), calc(5 * var(--spacing)));
  border-radius: calc(2 * var(--ui-radius));
  background: color-mix(in srgb, var(--ui-primary) 10%, var(--ui-bg));
}

.name {
  overflow-wrap: anywhere;
}

.toggle:focus-visible,
.current:has(:focus-visible) {
  outline: 2px solid var(--ui-text-highlighted);
  outline-offset: 2px;
}

@media (width < 64rem) {
  .current { margin-block-end: max(env(safe-area-inset-bottom), calc(12 * var(--spacing))); }
}
</style>

<style scoped>
.workspace-brand,
.workspace-context,
.workspace-account {
  display: flex;
  align-items: center;
  min-block-size: calc(11 * var(--spacing));
  border-radius: calc(2 * var(--ui-radius));
}

.workspace-context {
  min-inline-size: 0;
  max-inline-size: 18rem;
}

.workspace-account {
  align-items: stretch;
  max-inline-size: min(34vw, 16rem);
}

.workspace-brand:focus-visible,
.workspace-context:focus-visible,
.workspace-account:has(:focus-visible) {
  outline: 2px solid var(--ui-text-highlighted);
  outline-offset: var(--spacing);
}

@media (width < 64rem) {
  .workspace-title { display: none; }
  .workspace-mobile { max-inline-size: 34vw; }
}

@media (width >= 64rem) {
  .workspace-mobile { display: none; }
}
</style>
