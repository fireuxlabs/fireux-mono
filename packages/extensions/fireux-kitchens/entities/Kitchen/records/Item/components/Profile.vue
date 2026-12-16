<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Profile.vue -->
<template>
  <article class="profile" :class="{ preview, editing }">
    <div class="photo-frame photo-frame--card">
      <FirePhoto :src="item.image" :alt="item.name" />
    </div>
    <div class="identity">
      <template v-if="!editing">
        <KitchenItemCategory :category="item.category" />
        <component :is="preview ? 'h2' : 'h1'" class="title">{{ item.name }}</component>
        <p v-if="item.description" class="description">{{ item.description }}</p>
      </template>
      <slot />
      <ULink v-if="menu && !editing" raw class="on-menu" :to="{
        path: '/workspace/menus/' + menu.id, query: { itemId: item.id },
      }">
        <UIcon name="i-lucide-book-open" />View in Menu Studio
        <UIcon name="i-lucide-arrow-right" />
      </ULink>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { KitchenItem } from '../shared/item.model'
import { defaultMenus } from '../../../../Menu/shared/defaults'

const props = defineProps<{ item: KitchenItem; preview?: boolean; editing?: boolean }>()
const menu = computed(() => defaultMenus.find(menu => menu.category === props.item.category))
</script>

<style scoped>
.profile {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  overflow: hidden;
  border-radius: calc(3 * var(--ui-radius));
  background: var(--ui-bg-muted);
}
.photo-frame { aspect-ratio: 1.08; height: 100%; border-radius: 0; }
.identity { padding: clamp(1.5rem, 4cqi, 4rem); align-self: center; }
.title { font-size: clamp(2.5rem, 4.5cqi, 4rem); letter-spacing: -.055em; margin-block: 1rem; }
.description { margin-bottom: 1.5rem; color: var(--ui-text-toned); }
.on-menu {
  display: flex;
  align-items: center;
  gap: .75rem;
  border-top: 1px solid var(--ui-border);
  margin-top: 1.5rem;
  padding-top: 1.25rem;
  font-weight: 550;
}
.on-menu :last-child { margin-left: auto; }
.on-menu:hover { text-decoration: underline; }
.preview { display: block; }
.preview .photo-frame { aspect-ratio: 1.55; height: auto; }
.preview .identity { padding: clamp(1.125rem, 2cqi, 2rem); }
.preview .title { font-size: clamp(1.75rem, 2.7cqi, 2.75rem); margin-block: .75rem; }
.preview .description { font-size: .95rem; }
@container (max-width: 47.5rem) {
  .profile { display: block; }
  .photo-frame { height: auto; aspect-ratio: 1.32; }
  .editing .photo-frame { aspect-ratio: 2.35; }
  .identity { padding: 1.375rem; }
  .title { font-size: 2.4rem; }
}
</style>
