<!-- projects/misebox/interlaken-essen/app/pages/mis/stores/[storeId].vue -->
<template>
  <section class="market-page market-personal market-workbench">
    <div class="market-personal__content">
      <header class="market-workbench__header">
        <div>
          <p class="market-eyebrow">{{ copy('sell') }}</p>
          <h1>{{ store?.name || copy('market_loading') }}</h1>
          <p v-if="store">
            {{ storeStateLabel(store.publication_state) }} ·
            /marktplatz/{{ store.slug }}
          </p>
        </div>
        <NuxtLink to="/mis/stores" class="market-storefront__back">
          <UIcon name="i-lucide-arrow-left" aria-hidden="true" />
          {{ copy('market_my_stores') }}
        </NuxtLink>
      </header>

      <p v-if="state === 'loading'">{{ copy('market_loading') }}</p>
      <p v-if="message" :class="{ 'is-error': state === 'error' }">
        {{ message }}
      </p>

      <template v-if="store">
        <form class="market-workbench__form-card market-workbench__form" @submit.prevent="saveStore">
          <label>
            <span>{{ copy('market_store_name') }}</span>
            <input v-model="storeForm.name" required maxlength="80">
          </label>
          <label>
            <span>{{ copy('market_locality') }}</span>
            <input v-model="storeForm.locality" required maxlength="80">
          </label>
          <label class="market-workbench__wide">
            <span>{{ copy('market_store_description') }}</span>
            <textarea
              v-model="storeForm.description"
              required
              minlength="10"
              maxlength="1000"
              rows="4"
            />
          </label>
          <label>
            <span>{{ copy('market_postcode') }}</span>
            <input
              v-model="storeForm.postcode"
              required
              pattern="[0-9]{4}"
              maxlength="4"
            >
          </label>
          <fieldset class="market-workbench__wide">
            <legend>{{ copy('buy_categories_label') }}</legend>
            <label
              v-for="section in marketSections"
              :key="section.id"
              class="market-workbench__check"
            >
              <input
                v-model="storeForm.sections"
                type="checkbox"
                :value="section.id"
              >
              <span>{{ copy(section.labelKey) }}</span>
            </label>
          </fieldset>
          <div class="market-workbench__actions market-workbench__wide">
            <button type="submit" :disabled="state === 'saving'">
              <UIcon name="i-lucide-save" aria-hidden="true" />
              {{ copy('market_save_store') }}
            </button>
            <button
              v-if="store.publication_state === 'draft'"
              type="button"
              :disabled="state === 'saving'"
              @click="submitStore"
            >
              <UIcon name="i-lucide-send" aria-hidden="true" />
              {{ copy('market_submit_store') }}
            </button>
          </div>
        </form>
      </template>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useMarketplaceStoreWorkbench } from '@/MarketplaceStore/composables/useMarketplaceStoreWorkbench'

definePageMeta({ layout: 'marketplace' })

const {
  copy,
  marketSections,
  message,
  saveStore,
  state,
  store,
  storeForm,
  storeStateLabel,
  submitStore,
} = useMarketplaceStoreWorkbench()
</script>
