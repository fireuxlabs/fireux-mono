<!-- projects/misebox/interlaken-essen/app/layouts/marketplace.vue -->
<template>
  <div class="market-app">
    <div class="market-backdrop" aria-hidden="true">
      <img src="/img/app/background.png" alt="" />
    </div>

    <header class="market-header">
      <NuxtLink to="/" class="market-brand" aria-label="Interlaken Essen">
        <span class="market-brand__mark">
          <img src="/img/app/logo.png" alt="" />
        </span>
        <span>Interlaken Essen</span>
      </NuxtLink>

      <div class="market-header__tools">
        <nav class="market-nav" :aria-label="copy('site_main_navigation')">
          <NuxtLink
            to="/choufe"
            exact-active-class="market-nav__link--active"
            :aria-label="copy('buy')"
          >
            <UIcon name="i-lucide-shopping-basket" aria-hidden="true" />
            <span class="market-nav__label">{{ copy('buy') }}</span>
          </NuxtLink>
          <NuxtLink
            to="/marktplatz"
            exact-active-class="market-nav__link--active"
            :aria-label="copy('marketplace')"
          >
            <UIcon name="i-lucide-store" aria-hidden="true" />
            <span class="market-nav__label">{{ copy('marketplace') }}</span>
          </NuxtLink>
          <NuxtLink
            to="/verchoufe"
            exact-active-class="market-nav__link--active"
            :aria-label="copy('sell')"
          >
            <UIcon name="i-lucide-circle-plus" aria-hidden="true" />
            <span class="market-nav__label">{{ copy('sell') }}</span>
          </NuxtLink>
        </nav>

        <ClientOnly>
          <SproochliLanguageTrigger
            class="market-language"
            :language-options="siteSproochli.languageOptions"
            :selected-language="siteSproochli.selectedLanguage.value"
            :default-language="siteSproochli.defaultLanguage"
            :copy="{
              chooseLanguage: copy('language_trigger_choose'),
              currentSelection: copy('language_trigger_current'),
              defaultSelection: copy('language_trigger_default'),
              originalSelection: copy('language_trigger_original'),
              cached: copy('language_trigger_cached'),
              visitSproochli: copy('language_trigger_visit_sproochli'),
            }"
          />

          <template #fallback>
            <span
              class="market-language market-language--placeholder"
              aria-hidden="true"
            />
          </template>
        </ClientOnly>

      </div>
    </header>

    <div>
      <UMain><slot /></UMain>
    </div>

    <footer class="market-footer">
      <span>Misebox</span>
      <span>{{ copy('footer_tagline') }}</span>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useInterlakenCopy } from '@/composables/useInterlakenCopy'
import SproochliLanguageTrigger from 'fireux-sproochli/runtime/components/Sproochli/LanguageTrigger.vue'

const siteSproochli = useInterlakenCopy()
const { copy, locale } = siteSproochli
useHead(() => ({ htmlAttrs: { lang: locale.value } }))
</script>
