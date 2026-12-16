<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Card.vue -->
<template>
  <article class="menu-card">
    <div class="menu-cover">
      <div :id="factsId" class="menu-facts">
        <span>{{ menu.itemCount }} {{ menu.itemCount === 1 ? 'Item' : 'Items' }}</span>
        <slot />
      </div>
      <div class="identity">
        <UIcon :name="icon" aria-hidden="true" />
        <h2 class="menu-title">{{ menu.name }}</h2>
        <span>{{ menu.sectionCount ? menu.sectionCount + (menu.sectionCount === 1 ? ' section' : ' sections') : 'No sections yet' }}</span>
      </div>
      <ULink
        raw class="menu-open" :to="'/workspace/menus/' + encodeURIComponent(menu.id)"
        :aria-label="'Open ' + menu.name" :aria-describedby="factsId"
      >
        Open Studio <UIcon name="i-lucide-arrow-up-right" aria-hidden="true" />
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
const icon = computed(() => {
  switch (props.menu.id) {
    case 'food': return 'i-lucide-utensils-crossed'
    case 'drinks': return 'i-lucide-wine'
    case 'merchandise': return 'i-lucide-shopping-bag'
    default: return 'i-lucide-book-open'
  }
})
</script>

<style scoped>
.menu-card {
  position: relative;
  container-type: inline-size;
  border-radius: .2rem calc(2 * var(--ui-radius)) calc(2 * var(--ui-radius)) .2rem;
  box-shadow: inset .42rem 0 #0002, inset .55rem 0 #fff2, 1px 3px 7px #0002;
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
  padding: 9% 8% 9% 11%;
  gap: 3cqi;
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

.identity { display: grid; gap: 3cqi; }
.identity > span:first-child { font-size: 10cqi; margin-bottom: 4cqi; }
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
  border-radius: .2rem calc(2 * var(--ui-radius)) calc(2 * var(--ui-radius)) .2rem;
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
