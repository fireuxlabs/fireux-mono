<!-- projects/misebox/la-tap-berne/app/components/LaTapBerne/MenuReveal.vue -->
<template>
  <UButton
    v-if="!isOpen"
    class="latap-glass"
    icon="i-ph-fork-knife"
    label="View menu"
    size="xl"
    @click="openMenu"
  />
  <UModal
    :open="isOpen"
    fullscreen
    title="La Tap Berne menu"
    description="Comida Casera"
    @update:open="(value) => (value ? openMenu() : closeMenu())"
  >
    <template #body>
      <LaTapBerneMenuAccess />
    </template>
  </UModal>
</template>

<script setup lang="ts">
import { useMiseboxTenantChrome } from 'fireux-misebox/runtime/composables/fireux/app/useMiseboxTenantChrome'
import { onBeforeUnmount, ref } from 'vue'

const { setChromeHidden } = useMiseboxTenantChrome()
const isOpen = ref(false)

const openMenu = () => {
  isOpen.value = true
  setChromeHidden(true)
}

const closeMenu = () => {
  isOpen.value = false
  setChromeHidden(false)
}

onBeforeUnmount(() => {
  setChromeHidden(false)
})
</script>
