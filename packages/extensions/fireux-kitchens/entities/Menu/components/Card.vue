<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Card.vue -->
<template>
  <div class="menu-card">
    <div class="status">
      <strong v-if="venue">{{ venue }}</strong>
      <UBadge v-else-if="menu.published" label="Published" color="success" icon="i-lucide-radio" />
      <UBadge v-else label="Draft" color="neutral" />
      <UIcon name="i-lucide-arrow-up-right" aria-hidden="true" />
    </div>
    <div>
      <h2>{{ menu.name }}</h2>
      <p v-if="menu.description" class="line-clamp-2">{{ menu.description }}</p>
    </div>
    <footer v-if="!menu.itemCount && !menu.sectionCount">Add your first Item</footer>
    <footer v-else>
      {{ menu.itemCount }} {{ menu.itemCount === 1 ? 'offering' : 'offerings' }}
      · {{ menu.sectionCount }} {{ menu.sectionCount === 1 ? 'section' : 'sections' }}
    </footer>
  </div>
</template>

<script setup lang="ts">
import type { MenuCard } from '../shared/menu.model'
import { fonts, menuTheme } from '../shared/theme'

const props = defineProps<{ menu: MenuCard; venue?: string }>()
const theme = computed(() => menuTheme(props.menu.theme))
</script>

<style scoped>
.menu-card {
  container-type: inline-size;
  display: grid;
  grid-template-rows: auto 1fr auto;
  align-items: center;
  gap: 1.25rem;
  height: 100%;
  min-height: 16rem;
  overflow-wrap: anywhere;
  padding: 9% 8% 9% 11%;
  border-radius: .2rem var(--ui-radius) var(--ui-radius) .2rem;
  box-shadow: inset .42rem 0 #0002, inset .55rem 0 #fff2, 1px 3px 7px #0002;
  background: v-bind('theme.colours.background');
  color: v-bind('theme.colours.foreground');
}

h2 {
  font-family: v-bind('fonts[theme.fonts.heading]');
  font-size: clamp(1.5rem, 11cqi, 2.6rem);
  line-height: 1.05;
  letter-spacing: -.045em;
  font-weight: 600;
  text-wrap: balance;
}

.status { display: flex; align-items: center; justify-content: space-between; }
p { margin-top: .75rem; font-family: v-bind('fonts[theme.fonts.body]'); }
footer { padding-top: .75rem; border-top: 1px solid v-bind('theme.colours.accent'); font-size: .875rem; }
@container (max-width: 32rem) {
  .menu-card { min-height: 0; gap: 1rem; padding-block: 1.25rem; }
}
</style>
