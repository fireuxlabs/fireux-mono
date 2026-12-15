<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Card.vue -->
<template>
  <ULink raw :to="to" class="menu-card" :aria-label="menu.name" :aria-describedby="factsId">
    <div class="menu-cover">
      <div :id="factsId" class="menu-facts">
        <span>{{ menu.itemCount }} {{ menu.itemCount === 1 ? 'Item' : 'Items' }}</span>
        <span>{{ menu.published ? 'Published' : 'Draft' }}</span>
      </div>
      <h3 class="menu-title">{{ menu.name }}</h3>
      <span class="menu-open">Open Menu <UIcon name="i-lucide-arrow-up-right" aria-hidden="true" /></span>
    </div>
  </ULink>
</template>

<script setup lang="ts">
import type { MenuSummary } from '../shared/menu.model'
import { menuTheme } from '../shared/theme'

const props = defineProps<{ menu: MenuSummary; to: string }>()
const theme = computed(() => menuTheme(props.menu.id))
const factsId = useId()
</script>

<style scoped>
.menu-card {
  display: block;
  container-type: inline-size;
  border-radius: var(--ui-radius);
  background: v-bind('theme.background');
  color: v-bind('theme.foreground');
  font-family: v-bind('theme.bodyFont');
}

.menu-cover {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  aspect-ratio: 4 / 5;
  min-block-size: 100%;
  padding: 9% 8%;
  gap: 1rem;
  font-size: clamp(.8rem, 4.4cqi, 1rem);
  font-weight: 500;
}

.menu-facts, .menu-open {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: .35rem;
}

.menu-title {
  font-family: v-bind('theme.headingFont');
  font-size: 12cqi;
  line-height: 1.05;
  letter-spacing: -.045em;
  font-weight: 600;
  overflow-wrap: anywhere;
  text-wrap: balance;
}

.menu-open {
  border-block-start: 1px solid color-mix(in srgb, currentColor 40%, transparent);
  padding-block-start: 6%;
}

.menu-open > span {
  font-size: 1.35em;
}

.menu-card:focus-visible {
  outline: 3px solid var(--ui-text-highlighted);
  outline-offset: 3px;
}

.menu-card:is(:hover, :focus-visible) .menu-open {
  text-decoration: underline;
  text-underline-offset: .2em;
}
</style>
