<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Card.vue -->
<template>
  <div class="menu-card">
    <h2>{{ menu.name }}</h2>
    <pre>{{ menu }}</pre>
  </div>
</template>

<script setup lang="ts">
import type { MenuCard } from '../shared/menu.model'
import { fonts, menuTheme } from '../shared/theme'

const props = defineProps<{ menu: MenuCard }>()
const theme = computed(() => menuTheme(props.menu.theme))
</script>

<style scoped>
.menu-card {
  container-type: inline-size;
  display: grid;
  align-items: center;
  aspect-ratio: 4 / 5;
  padding: 9% 8% 9% 11%;
  border-radius: .2rem var(--ui-radius) var(--ui-radius) .2rem;
  box-shadow: inset .42rem 0 #0002, inset .55rem 0 #fff2, 1px 3px 7px #0002;
  background: v-bind('theme.colours.background');
  color: v-bind('theme.colours.foreground');
}

h2 {
  font-family: v-bind('fonts[theme.fonts.heading]');
  font-size: 12cqi;
  line-height: 1.05;
  letter-spacing: -.045em;
  font-weight: 600;
  overflow-wrap: anywhere;
  text-wrap: balance;
}

pre {
  font-size: clamp(.75rem, 5cqi, .875rem);
  line-height: 1.35;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
</style>
