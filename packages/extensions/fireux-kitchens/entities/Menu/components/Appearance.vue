<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Appearance.vue -->
<template>
  <UModal title="Appearance" @update:open="draft = menuTheme(theme)">
    <UButton label="Appearance" color="neutral" variant="outline" :disabled="busy" />
    <template #body="{ close }">
      <form class="workspace-form" @submit.prevent="apply(close)">
        <div class="preview" :style="{ background: draft.colours.background, color: draft.colours.foreground }">
          <strong :style="{ fontFamily: fonts[draft.fonts.heading] }">{{ name }}</strong>
          <p :style="{ fontFamily: fonts[draft.fonts.body], color: draft.colours.accent }">Menu preview</p>
        </div>
        <div class="workspace-actions">
          <UButton v-for="(palette, label) in palettes" :key="label" :label="label" color="neutral"
            :variant="palette.background === draft.colours.background ? 'solid' : 'outline'"
            @click="draft = { ...draft, colours: palette }" />
        </div>
        <UFormField v-for="part in parts" :key="part" :label="part === 'heading' ? 'Headings' : 'Body text'">
          <USelect :model-value="draft.fonts[part]" :items="Object.keys(fonts)" class="font-choice"
            @update:model-value="chooseFont(part, $event)" />
        </UFormField>
        <div class="workspace-actions">
          <UButton type="submit" label="Save appearance" :loading="busy" />
          <UButton label="Cancel" variant="ghost" :disabled="busy" @click="close()" />
        </div>
      </form>
    </template>
  </UModal>
</template>

<script setup lang="ts">
import { fonts, menuTheme, palettes, type MenuTheme } from '../shared/theme'
import type { MenuCommand } from '../shared/menu.command'

const props = defineProps<{ name: string; theme?: MenuTheme; busy: boolean; save: (command: MenuCommand) => Promise<boolean> }>()
const draft = ref(menuTheme(props.theme))
const parts = ['heading', 'body'] as const
function chooseFont(part: typeof parts[number], font: string) {
  if (Object.hasOwn(fonts, font)) draft.value = { ...draft.value, fonts: { ...draft.value.fonts, [part]: font } }
}
async function apply(close: () => void) {
  if (await props.save({ action: 'appearance', theme: draft.value })) close()
}
</script>

<style scoped>
.preview {
  border-radius: calc(2 * var(--ui-radius));
  padding: calc(6 * var(--spacing));
  text-align: center;
}
.preview strong { font-size: var(--text-2xl); }
.font-choice { inline-size: 100%; }
</style>
