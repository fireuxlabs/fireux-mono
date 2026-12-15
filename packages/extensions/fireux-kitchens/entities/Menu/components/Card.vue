<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Card.vue -->
<template>
  <UCard as="article" class="menu-card">
    <template #header>
      <div class="menu-cover">
        <UIcon name="i-lucide-book-open" size="26" aria-hidden="true" />
        <h3 class="title menu-title">{{ name }}</h3>
        <ULink :to="to" :aria-label="name" raw class="menu-card-link" />
        <UBadge
          :color="published ? 'success' : 'neutral'"
          :class="{ 'menu-badge--published': published }"
          class="menu-badge"
          variant="soft"
          size="lg"
        >
          {{ published ? 'Published' : 'Draft' }}
        </UBadge>
      </div>
    </template>
    <p v-if="description" class="description menu-description">{{ description }}</p>
    <p v-else-if="itemCount === 0" class="description">No Items on this Menu yet.</p>
    <template #footer>
      <div class="menu-facts">
        <span>{{ itemCount }} {{ itemCount === 1 ? 'Item' : 'Items' }}</span>
      </div>
    </template>
  </UCard>
</template>

<script setup lang="ts">
defineProps<{
  name: string
  description: string
  published: boolean
  itemCount: number
  to: string
}>()
</script>

<style scoped>
.menu-card {
  position: relative;
  display: flex;
  flex-direction: column;
  aspect-ratio: 14 / 13;
  padding: 3px;
}

.menu-card-link {
  position: absolute;
  inset: 0;
  border-radius: inherit;
}

.menu-card-link:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: 2px;
}

.menu-card:has(.menu-card-link:hover) .menu-title {
  text-decoration: underline;
}

.menu-card > :deep([data-slot="header"]) {
  padding: 0;
  border: 0;
}

.menu-card > :deep([data-slot="body"]) {
  flex: 1;
  padding: 1rem;
}

.menu-card > :deep([data-slot="footer"]) {
  margin-inline: 1rem;
  padding: .875rem 0;
}

.menu-cover {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .75rem;
  padding: 1.125rem 1rem;
  border-radius: var(--ui-radius);
  background: color-mix(in oklab, var(--ui-primary) 14%, var(--ui-bg));
  color: var(--ui-primary);
}

.menu-title {
  flex: 1 1 8ch;
  min-inline-size: 0;
  color: var(--ui-text-highlighted);
  font-size: 1.625rem;
}

.menu-badge {
  border-radius: 999px;
  font-weight: 600;
}

.menu-badge--published {
  color: light-dark(var(--ui-color-success-800), var(--ui-color-success-300));
}

.menu-description {
  color: var(--ui-text-toned);
  font-size: .9375rem;
  overflow-wrap: anywhere;
}

.menu-facts {
  display: flex;
  flex-wrap: wrap;
  gap: .5rem 1rem;
  color: var(--ui-text-toned);
  font-size: .875rem;
}
</style>
