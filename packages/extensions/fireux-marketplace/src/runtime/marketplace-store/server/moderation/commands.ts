// packages/extensions/fireux-marketplace/src/runtime/marketplace-store/server/moderation/commands.ts
import { FieldValue } from 'firebase-admin/firestore'
import { createError, type H3Event } from 'h3'
import { serverAuditStamp } from 'fireux-core/runtime/server/utils/records/stamps'
import { runGuardedServerTransaction } from 'fireux-core/runtime/server/utils/firestore-mutations/server-transaction'
import { serverMarketplaceStoresTarget } from '../mutation-targets'
import type { MarketplaceStore } from '../../models/marketplace.model.ts'
import type {
  MarketplaceAdminStoresResponse,
  MarketplaceMutationResponse,
  MarketplaceStoreModerationIntent,
} from '../../models/marketplace-api.model.ts'
import { marketplaceDocumentId } from '../core/validation'
import {
  STORE_LIMIT,
  badRequest,
  canonicalStore,
  canonicalGuardedStore,
  privateRead,
  readStoreOffers,
  requireMarketplaceAdmin,
  sortRecent,
  storeRef,
  storesRef,
  text,
} from '../core/authority'
import { assertOfferMethods } from '../offers/commands'

export async function listAdminMarketplaceStores(
  event: H3Event
): Promise<MarketplaceAdminStoresResponse> {
  privateRead(event)
  const current = await requireMarketplaceAdmin(event)
  const snapshot = await storesRef(current.db, current.appId)
    .where('management.app_id', '==', current.appId)
    .limit(STORE_LIMIT + 1)
    .get()
  return {
    items: sortRecent(snapshot.docs.slice(0, STORE_LIMIT).map(canonicalStore)),
    truncated: snapshot.size > STORE_LIMIT,
  }
}

export const MODERATION_TRANSITIONS: Record<
  MarketplaceStoreModerationIntent['action'],
  {
    from: MarketplaceStore['publication_state']
    to: MarketplaceStore['publication_state']
  }
> = {
  approve: { from: 'pending_review', to: 'published' },
  return: { from: 'pending_review', to: 'draft' },
  pause: { from: 'published', to: 'paused' },
  resume: { from: 'paused', to: 'published' },
}

export async function moderateMarketplaceStore(
  event: H3Event,
  rawStoreId: unknown,
  input: MarketplaceStoreModerationIntent
): Promise<MarketplaceMutationResponse<MarketplaceStore>> {
  const current = await requireMarketplaceAdmin(event)
  const storeId = badRequest(() =>
    marketplaceDocumentId(rawStoreId, 'Store id')
  )
  const transition =
    MODERATION_TRANSITIONS[
      text(input?.action) as keyof typeof MODERATION_TRANSITIONS
    ]
  if (!transition) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Marketplace moderation action is invalid.',
    })
  }
  const ref = storeRef(current.db, current.appId, storeId)
  if (transition.to === 'published') {
    const store = canonicalStore(await ref.get())
    if (!store.fulfilment_methods.length) {
      throw createError({
        statusCode: 409,
        statusMessage:
          'Choose collection or local delivery before publishing the Store.',
      })
    }
    if (transition.from === 'paused') {
      const publishedOffers = await readStoreOffers(ref, true)
      publishedOffers.forEach((offer) => assertOfferMethods(store, offer))
    }
  }
  const stores = serverMarketplaceStoresTarget
  await runGuardedServerTransaction({ kind: 'runtime' }, async (mutations) => {
    const snapshot = await mutations.read(stores, storeId)
    const store = canonicalGuardedStore(storeId, snapshot)
    if (store.publication_state !== transition.from) {
      throw createError({
        statusCode: 409,
        statusMessage: `Store cannot be moderated from ${store.publication_state}.`,
      })
    }
    mutations.update(stores, storeId, {
      publication_state: transition.to,
      ...(transition.to === 'published'
        ? { published_at: FieldValue.serverTimestamp() }
        : {}),
      updated: serverAuditStamp({ by: current.uid }),
    })
  })
  return { ok: true, item: canonicalStore(await ref.get()) }
}
