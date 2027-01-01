<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Customer.vue -->
<template>
  <div class="paper">
    <article ref="edition" class="edition" tabindex="-1">
      <header>
        <p>{{ menu.kitchen }}</p>
        <h1>{{ menu.name }}</h1>
        <div v-if="menu.description">{{ menu.description }}</div>
      </header>
      <nav v-if="headings.length > 1" aria-label="Menu sections">
        <label>
          <UIcon name="i-lucide-list" />
          <select aria-label="Jump to section" @change="jump">
            <option value="" disabled selected>{{ headings.length }} sections</option>
            <option v-for="{ title, index } in headings" :key="index" :value="index">{{ title }}</option>
          </select>
          <UIcon name="i-lucide-chevron-down" />
        </label>
        <button type="button" @click="goTo(edition)">Top <UIcon name="i-lucide-arrow-up" /></button>
      </nav>
      <p v-if="!menu.items.length" class="empty">There are no Items on this Menu right now.</p>
      <template v-for="(item, index) in menu.items" :key="index">
        <h2 v-if="item.heading" :data-section="index" tabindex="-1">{{ item.heading }}</h2>
        <p v-if="item.sectionDescription" class="intro">{{ item.sectionDescription }}</p>
        <div class="dish">
          <div class="line">
            <h3>{{ item.name }}</h3>
            <div v-if="item.price !== undefined || !item.available" class="facts">
              <span v-if="item.price !== undefined">{{ formatPrice(item.price, menu.currency, 'de-CH') }}</span>
              <small v-if="!item.available">Sold out</small>
            </div>
          </div>
          <p v-if="item.description">{{ item.description }}</p>
          <div v-if="item.options?.length" class="choices">
            <h4>Options</h4>
            <div v-for="(option, i) in item.options" :key="i">
              <div class="line">
                <b>{{ option.name }}</b>
                <span>{{ formatPrice(option.price, menu.currency, 'de-CH') }}</span>
              </div>
              <p v-if="option.description">{{ option.description }}</p>
            </div>
          </div>
          <div v-if="item.extras?.length" class="choices">
            <h4>Extras</h4>
            <div v-for="(extra, i) in item.extras" :key="i" class="line">
              <b>{{ extra.name }}</b>
              <span>+ {{ formatPrice(extra.price, menu.currency, 'de-CH') }}</span>
            </div>
          </div>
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
const bodyFont = computed(() => fonts[theme.value.fonts.body])
const headingFont = computed(() => fonts[theme.value.fonts.heading])
const edition = useTemplateRef<HTMLElement>('edition')
const headings = computed(() => props.menu.items.flatMap((item, index) =>
  item.heading ? [{ title: item.heading, index }] : []))

function goTo(target?: HTMLElement | null) {
  target?.focus({ preventScroll: true })
  target?.scrollIntoView({ block: 'start' })
}

function jump(event: Event) {
  const select = event.target as HTMLSelectElement
  goTo(edition.value?.querySelector<HTMLElement>(`[data-section="${select.value}"]`))
  select.value = ''
}
</script>

<style scoped>
.paper {
  --paper: v-bind('theme.colours.background');
  --accent: v-bind('theme.colours.accent');
  --rule: color-mix(in srgb, currentColor 22%, transparent);
  container-type: inline-size;
  min-height: 100%;
  background: var(--paper);
  color: v-bind('theme.colours.foreground');
  font-family: v-bind(bodyFont);
  overflow-wrap: anywhere;
}
.edition {
  max-width: 48rem;
  margin: auto;
  padding: clamp(1.75rem, 7cqi, 4rem) clamp(1rem, 5.5cqi, 3rem) 4rem;
  scroll-margin-top: 12rem;
}
header, h2, .intro, .empty { text-align: center; }
header p, h2 {
  display: flex;
  align-items: center;
  gap: 1rem;
  color: var(--accent);
  font-weight: 600;
}
header p {
  justify-content: center;
  text-transform: uppercase;
  letter-spacing: .18em;
  font-size: .8rem;
}
header p::before, header p::after, h2::before, h2::after {
  content: "";
  height: 1px;
  background: currentColor;
  opacity: .5;
  flex: 1;
}
header p::before, header p::after { max-width: 2.5rem; }
h1, h2 {
  font-family: v-bind(headingFont);
  line-height: 1.08;
  text-wrap: balance;
  font-weight: 600;
}
h1 {
  margin: .75rem 0;
  letter-spacing: -.05em;
  font-size: clamp(1.85rem, 9.5cqi, 4rem);
}
nav {
  position: sticky;
  top: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--paper);
  color: var(--accent);
  border-block: 1px solid var(--rule);
  margin-top: 1.5rem;
  box-shadow: 0 -1.5rem var(--paper);
  font: 600 .9rem/1.25 system-ui, sans-serif;
}
nav label, nav button { display: flex; align-items: center; gap: .45rem; min-height: 2.8rem; cursor: pointer; }
nav label { position: relative; }
nav label > :first-child, nav label > :last-child { position: absolute; pointer-events: none; }
nav label > :last-child { right: 0; }
nav select {
  appearance: none;
  width: 15ch;
  min-height: 2.8rem;
  padding-inline: 1.4rem;
  background: var(--paper);
  color: inherit;
  cursor: pointer;
}
nav option { font-weight: 400; }
nav select:focus-visible, nav button:focus-visible { outline: 2px solid currentColor; }
h2 {
  margin-top: 2.25rem;
  font-size: clamp(1.4rem, 5cqi, 1.9rem);
  letter-spacing: -.025em;
  scroll-margin-top: 4rem;
}
h2:focus-visible { outline: 1px dashed var(--accent); outline-offset: .35rem; }
nav + h2 { margin-top: 1.5rem; }
.intro { margin-top: .6rem; }
.dish {
  font-size: clamp(1rem, 3cqi, 1.125rem);
  padding-block: 1rem;
  break-inside: avoid;
}
.dish + .dish { border-top: 1px solid var(--rule); }
.line {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  column-gap: .75rem;
  align-items: baseline;
  line-height: 1.35;
}
h3 { font-weight: 650; }
.facts { display: grid; justify-items: end; gap: .35rem; }
.facts small {
  white-space: nowrap;
  color: var(--accent);
  border: 1px solid currentColor;
  border-radius: .35em;
  padding: .15em .5em;
  font: 600 .75rem/1.4 system-ui, sans-serif;
}
.line span { white-space: nowrap; font-size: .92em; font-variant-numeric: tabular-nums; font-weight: 550; }
header div, .intro, .dish p { white-space: pre-line; }
.dish p { font-size: .91em; margin-top: .25rem; line-height: 1.45; }
.choices {
  display: grid;
  gap: .65rem;
  margin-top: .8rem;
  padding-left: .85rem;
  border-left: 2px solid var(--rule);
  font-size: .94em;
}
h4 {
  color: var(--accent);
  font: 650 .8rem/1.3 system-ui, sans-serif;
  letter-spacing: .08em;
  text-transform: uppercase;
}
.choices b { font-weight: 600; }
.empty { margin-top: 2.5rem; }
@media print {
  nav { display: none; }
  h2, .intro { break-after: avoid; }
}
</style>
