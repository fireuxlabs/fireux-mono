<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Card.vue -->
<template>
  <ULink raw :to="to" class="menu-card" :data-menu="menuId" :aria-label="name" :aria-describedby="factsId">
    <div class="menu-cover">
      <div :id="factsId" class="menu-facts">
        <span>{{ itemCount }} {{ itemCount === 1 ? 'Item' : 'Items' }}</span>
        <span>{{ published ? 'Published' : 'Draft' }}</span>
      </div>
      <h3 class="menu-title">{{ name }}</h3>
      <span class="menu-open">Open Menu <UIcon name="i-lucide-arrow-up-right" aria-hidden="true" /></span>
    </div>
  </ULink>
</template>

<script setup lang="ts">
defineProps<{
  menuId: string
  name: string
  published: boolean
  itemCount: number
  to: string
}>()
const factsId = useId()
</script>

<style scoped>
.menu-card {
  display: block;
  container-type: inline-size;
  border-radius: var(--ui-radius);
  background: var(--ui-bg-elevated);
  color: var(--ui-text-highlighted);
}

.menu-card[data-menu="food"] {
  background: #962f21;
  color: #ffebc8;
}

.menu-card[data-menu="drinks"] {
  background: #163d4a;
  color: #bde0d9;
}

.menu-card[data-menu="merchandise"] {
  background: #efcd78;
  color: #4e301c;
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

.menu-card:focus-visible {
  outline: 3px solid var(--ui-text-highlighted);
  outline-offset: 3px;
}

.menu-card:is(:hover, :focus-visible) .menu-open {
  text-decoration: underline;
  text-underline-offset: .2em;
}
</style>
