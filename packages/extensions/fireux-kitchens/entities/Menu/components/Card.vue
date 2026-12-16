<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Card.vue -->
<template>
  <article class="menu-card">
    <div class="menu-cover">
      <div :id="factsId" class="menu-facts">
        <span>{{ menu.itemCount }} {{ menu.itemCount === 1 ? 'offering' : 'offerings' }}</span>
        <slot />
      </div>
      <div class="identity">
        <div v-if="menu.categories.length" class="categories">
          <KitchenItemCategory v-for="category in menu.categories" :key="category" :category="category" />
        </div>
        <h2 class="menu-title">{{ menu.name }}</h2>
        <span>{{ menu.sectionCount ? menu.sectionCount + (menu.sectionCount === 1 ? ' section' : ' sections') : 'No sections yet' }}</span>
      </div>
      <ULink
        raw class="menu-open" :to="'/workspace/menus/' + encodeURIComponent(menu.id)"
        :aria-label="'Open ' + menu.name + ' in Menu Studio'" :aria-describedby="factsId"
      >
        <span><UIcon name="i-lucide-book-open" aria-hidden="true" /> Menu Studio</span>
        <UIcon name="i-lucide-arrow-up-right" aria-hidden="true" />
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
.categories { display: flex; flex-wrap: wrap; gap: .35rem .8rem; }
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
  border-block-start: 1px solid v-bind('theme.accent');
  padding-block-start: 6%;
}

.menu-open > span:first-child { display: inline-flex; align-items: center; gap: .45em; }
.menu-open > span:last-child, .menu-open > span > span { font-size: 1.2em; }
@container (max-width: 13rem) {
  .menu-open { font-size: .75rem; }
  .menu-open > span:last-child { display: none; }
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
