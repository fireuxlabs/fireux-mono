// projects/misebox/interlaken-essen/app/MarketplaceStore/composables/useMarketplaceStoreWorkbench.ts
import { useMarketplaceClient } from 'fireux-marketplace/runtime/marketplace-store/composables/useMarketplaceClient'
import { useMarketplaceCommands } from 'fireux-marketplace/runtime/marketplace-store/composables/useMarketplaceCommands'

import { computed, reactive, ref, watch } from 'vue'
import { useInterlakenCopy } from '@/composables/useInterlakenCopy'
import { marketSections } from '@/content/market-sections'
import type {
  MarketplaceStoreState,
} from 'fireux-marketplace/runtime/marketplace-store/models/marketplace.model'

export function useMarketplaceStoreWorkbench() {
  const { copy } = useInterlakenCopy()
  const route = useRoute()
  const storeId = computed(() => {
    const id = route.params.storeId
    return typeof id === 'string' ? id.trim() : ''
  })
  const marketplace = useMarketplaceCommands([storeId])
  const client = useMarketplaceClient(useFirebaseFetch)
  const detail = client.managedStore(storeId)
  const store = computed(() => detail.data.value?.store)
  const state = ref<'loading' | 'idle' | 'saving' | 'error'>('loading')
  const message = ref('')
  watch(
    marketplace.scopeEpoch,
    () => {
      state.value = 'idle'
      message.value = ''
      Object.assign(storeForm, { name: '', description: '', locality: '', postcode: '', sections: [] })
    },
    { flush: 'sync' }
  )
  const storeForm = reactive({
    name: '',
    description: '',
    locality: '',
    postcode: '',
    sections: [] as string[],
  })

  function fillStoreForm() {
    if (!store.value) return
    storeForm.name = store.value.name
    storeForm.description = store.value.description
    storeForm.locality = store.value.locality.label
    storeForm.postcode = store.value.locality.postal_code
    storeForm.sections = [...store.value.section_ids]
  }

  async function load() {
    const isCurrent = marketplace.captureIntent()
    state.value = 'loading'
    message.value = ''
    try {
      await detail.refresh()
      if (!isCurrent()) return
      if (detail.error.value) throw detail.error.value
      fillStoreForm()
      state.value = 'idle'
    } catch {
      if (!isCurrent()) return
      state.value = 'error'
      message.value = copy('market_generic_error')
    }
  }

  function storeStateLabel(state: MarketplaceStoreState) {
    return copy(
      `market_store_${state}` as
        | 'market_store_draft'
        | 'market_store_pending_review'
        | 'market_store_published'
        | 'market_store_paused'
    )
  }

  async function saveStore() {
    const isCurrent = marketplace.captureIntent()
    if (!store.value) return
    state.value = 'saving'
    try {
      await marketplace.patchStore(store.value.id, {
        name: storeForm.name.trim(),
        description: storeForm.description.trim(),
        locality: {
          label: storeForm.locality.trim(),
          postal_code: storeForm.postcode.trim(),
        },
        section_ids: storeForm.sections,
      })
      if (!isCurrent()) return
      message.value = copy('market_store_saved')
      await load()
    } catch {
      if (!isCurrent()) return
      state.value = 'error'
      message.value = copy('market_generic_error')
    }
  }

  async function submitStore() {
    const isCurrent = marketplace.captureIntent()
    if (!store.value) return
    state.value = 'saving'
    try {
      await marketplace.submitStore(store.value.id)
      if (!isCurrent()) return
      await load()
    } catch {
      if (!isCurrent()) return
      state.value = 'error'
      message.value = copy('market_generic_error')
    }
  }

  watch(detail.status, (status) => {
    if (state.value === 'saving') return
    if (status === 'error') {
      state.value = 'error'
      message.value = copy('market_generic_error')
    } else {
      state.value = status === 'pending' ? 'loading' : 'idle'
      message.value = ''
    }
  }, { immediate: true })
  watch(() => store.value?.id, id => { if (id) fillStoreForm() })

  return {
    copy,
    marketSections,
    message,
    saveStore,
    state,
    store,
    storeForm,
    storeStateLabel,
    submitStore,
  }
}
