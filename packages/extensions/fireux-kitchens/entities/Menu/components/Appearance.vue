<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Appearance.vue -->
<template>
  <UPopover v-model:open="open">
    <UButton class="appearance-trigger" size="xl" aria-label="Appearance" title="Appearance" icon="i-lucide-palette" color="neutral" variant="outline">
      <span class="caption">Appearance{{ draft ? ' ·' : '' }}</span>
    </UButton>
    <template #content>
      <div class="appearance">
        <strong>Menu appearance</strong>
        <div class="sample" :style="{ background: theme.colours.background, color: theme.colours.foreground }">
          <span :style="{ fontFamily: fonts[theme.fonts.heading] }">{{ menu.name }}</span>
          <small :style="{ fontFamily: fonts[theme.fonts.body], color: theme.colours.accent }">{{ palette }} · {{ theme.fonts.heading }} / {{ theme.fonts.body }}</small>
        </div>
        <div class="swatches" role="group" aria-label="Colour palette">
          <button
            v-for="(pair, label) in palettes" :key="label" :aria-label="label" :title="label"
            :aria-pressed="label === palette" :disabled="busy" :style="{ background: pair.background, color: pair.foreground }"
            @click="change({ colours: pair })"
          >Aa</button>
        </div>
        <label>Accent
          <USelect aria-label="Accent colour" :items="accents" :model-value="theme.colours.accent" :disabled="busy"
            @update:model-value="change({ colours: { ...theme.colours, accent: $event } })" />
        </label>
        <label>Headings <USelect aria-label="Heading font" :items="typefaces" :model-value="theme.fonts.heading" :disabled="busy" @update:model-value="change({ fonts: { ...theme.fonts, heading: $event } })" /></label>
        <label>Body <USelect aria-label="Body font" :items="typefaces" :model-value="theme.fonts.body" :disabled="busy" @update:model-value="change({ fonts: { ...theme.fonts, body: $event } })" /></label>
        <div>
          <UButton label="Save appearance" color="neutral" :disabled="busy || !draft" @click="submit" />
          <UButton label="Cancel" color="neutral" variant="ghost" :disabled="busy" @click="cancel" />
        </div>
      </div>
    </template>
  </UPopover>
</template>

<script setup lang="ts">
import type { MenuCommand } from '../shared/menu.command'
import type { Menu } from '../shared/menu.model'
import { accentChoices, fonts, menuTheme, palettes, type MenuTheme } from '../shared/theme'

const props = defineProps<{
  menu: Menu
  busy: boolean
  save: (command: MenuCommand) => Promise<boolean>
}>()
const draft = defineModel<MenuTheme>()
const open = ref(false)
const typefaces = Object.keys(fonts) as (keyof typeof fonts)[]
const saved = computed(() => menuTheme(props.menu.theme))
const theme = computed(() => draft.value ?? saved.value)
const palette = computed(() => Object.entries(palettes).find(([, pair]) => pair.background === theme.value.colours.background)?.[0])
const accents = computed(() => Object.entries(accentChoices(theme.value.colours.background))
  .map(([label, value]) => ({ label, value })))

function change(fields: Partial<MenuTheme>) {
  const next = { ...theme.value, ...fields }
  const original = saved.value
  draft.value = next.colours.background === original.colours.background && next.colours.accent === original.colours.accent &&
    next.fonts.heading === original.fonts.heading &&
    next.fonts.body === original.fonts.body ? undefined : next
}

function cancel() {
  draft.value = undefined
  open.value = false
}

async function submit() {
  if (draft.value && await props.save({ action: 'edit', theme: draft.value })) cancel()
}
</script>

<style scoped>
.appearance, .sample { display: grid; gap: .9rem; padding: 1rem; }
.appearance { width: min(20rem, 89vw); font-size: .9rem; }
.sample { border-radius: var(--ui-radius); overflow-wrap: anywhere; }
.sample span { font-size: 1.6rem; font-weight: 600; line-height: 1.1; }
.swatches, label { display: flex; align-items: center; justify-content: space-between; }
.swatches button { border-radius: 50%; width: 2.75rem; height: 2.75rem; cursor: pointer; }
.swatches button[aria-pressed=true] { outline: 2px solid var(--ui-text-highlighted); outline-offset: 2px; }
label > * { width: 65%; }
@container (max-width: 32rem) {
  .appearance-trigger { width: 2.5rem; justify-content: center; }
  .caption { display: none; }
}
</style>
