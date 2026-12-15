<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Card.vue -->
<template>
  <article class="menu-card">
    <div class="menu-cover">
      <div :id="factsId" class="menu-facts">
        <span>{{ menu.itemCount }} {{ menu.itemCount === 1 ? 'Item' : 'Items' }}</span>
        <slot />
      </div>
      <h3 class="menu-title">{{ menu.name }}</h3>
      <ULink
        raw class="menu-open" :to="'/workspace/menus/' + encodeURIComponent(menu.id)"
        :aria-label="'Open ' + menu.name" :aria-describedby="factsId"
      >
        Open Menu <UIcon name="i-lucide-arrow-up-right" aria-hidden="true" />
      </ULink>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { MenuSummary } from '../shared/menu.model'
import { fonts, menuTheme } from '../shared/theme'

const props = defineProps<{ menu: MenuSummary }>()
const theme = computed(() => menuTheme(props.menu.id, props.menu.theme))
const factsId = useId()
</script>

<style scoped>
.menu-card {
  position: relative;
  container-type: inline-size;
  border-radius: var(--ui-radius);
  background: v-bind('theme.background');
  color: v-bind('theme.foreground');
  font-family: v-bind('fonts[theme.bodyFont]');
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
  font-family: v-bind('fonts[theme.headingFont]');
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

a.menu-open::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: var(--ui-radius);
}

a.menu-open:focus-visible::after {
  outline: 3px solid var(--ui-text-highlighted);
  outline-offset: 3px;
}

a.menu-open:is(:hover, :focus-visible) {
  text-decoration: underline;
  text-underline-offset: .2em;
}
</style>
