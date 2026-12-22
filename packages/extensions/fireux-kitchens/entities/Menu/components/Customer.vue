<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Customer.vue -->
<template>
  <div class="paper">
    <article class="edition">
      <header>
        <p>{{ menu.kitchen }}</p>
        <h1>{{ menu.name }}</h1>
        <div v-if="menu.description">{{ menu.description }}</div>
      </header>
      <p v-if="!menu.items.length" class="empty">There are no Items on this Menu right now.</p>
      <template v-for="(item, index) in menu.items" :key="index">
        <h2 v-if="item.heading">{{ item.heading }}</h2>
        <p v-if="item.sectionDescription">{{ item.sectionDescription }}</p>
        <div class="dish">
          <strong>{{ item.name }} <small v-if="!item.available">Sold out</small></strong>
          <span v-if="item.price !== undefined">{{ formatPrice(item.price, menu.currency, 'de-CH') }}</span>
          <p v-if="item.description">{{ item.description }}</p>
        </div>
        <div v-if="item.options || item.extras" class="dish">
          <template v-for="(option, i) in item.options" :key="'option-' + i">
            <div>{{ option.name }}<p v-if="option.description">{{ option.description }}</p></div>
            <span>{{ formatPrice(option.price, menu.currency, 'de-CH') }}</span>
          </template>
          <template v-for="(extra, i) in item.extras" :key="'extra-' + i">
            <div>{{ extra.name }}</div>
            <span>+ {{ formatPrice(extra.price, menu.currency, 'de-CH') }}</span>
          </template>
        </div>
      </template>
    </article>
  </div>
</template>

<script setup lang="ts">
import type { CustomerMenu } from '../shared/sections'
import { formatPrice } from 'fireux-core/format-price'
import { menuTheme, fonts } from '../shared/theme'

const props = defineProps<{ menu: CustomerMenu }>()
const theme = computed(() => menuTheme(props.menu.theme))
</script>

<style scoped>
.paper {
  container-type: inline-size;
  min-height: 100%;
  background: v-bind('theme.colours.background');
  color: v-bind('theme.colours.foreground');
  font-family: v-bind('fonts[theme.fonts.body]');
  overflow-wrap: anywhere;
}
.edition {
  max-width: 46rem;
  margin: auto;
  padding: clamp(1.85rem, 8cqi, 5rem) 8%;
}
header, h2, .empty { text-align: center; }
header p {
  text-transform: uppercase;
  letter-spacing: .19em;
  font-size: .75rem;
  font-weight: 600;
}
h1, h2 {
  font-family: v-bind('fonts[theme.fonts.heading]');
  line-height: 1.08;
  text-wrap: balance;
  font-weight: 600;
}
h1 {
  margin: .8rem 0;
  letter-spacing: -.055em;
  font-size: clamp(2rem, 10cqi, 4.5rem);
}
h2 {
  color: v-bind('theme.colours.accent');
  margin: 2rem 0 1.35rem;
  padding: .9rem 0;
  font-size: clamp(1.2rem, 4.5cqi, 1.75rem);
  letter-spacing: -.025em;
  border-block: 1px solid color-mix(in srgb, currentColor 55%, transparent);
}
.dish {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  column-gap: .75rem;
  align-items: baseline;
  font-size: clamp(1rem, 3.3cqi, 1.125rem);
  margin-top: 1.2rem;
}
.dish strong { font-weight: 600; }
.dish small {
  display: inline-block;
  border: 1px solid currentColor;
  border-radius: .3em;
  padding: .1em .45em;
  font: 600 .75rem/1.4 system-ui, sans-serif;
  vertical-align: middle;
}
.dish span { white-space: nowrap; font-size: .9em; font-variant-numeric: tabular-nums; }
.dish p { grid-column: 1; font-size: .88em; margin-top: .2rem; line-height: 1.45; }
.dish strong + p { grid-column: 1/-1; }
.empty { margin-top: 2.5rem; }
</style>
