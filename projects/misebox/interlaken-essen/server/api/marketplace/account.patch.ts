// projects/misebox/interlaken-essen/server/api/marketplace/account.patch.ts
import { createError, defineEventHandler, readBody } from 'h3'
import { FieldValue } from 'firebase-admin/firestore'
import { marketplaceAccount } from '../../marketplace-account'
import {
  MARKETPLACE_PROFILE_KIND,
  marketplaceProfileAppStatePath,
  marketplaceProfilePath,
  type MarketplaceAccountSettings,
  type MarketplaceAccountSettingsInput,
} from '../../../app/content/marketplace-profile'

type RecordValue = Record<string, unknown>

const allowedFields = new Set(['delivery_address'])

function fail(statusCode: number, statusMessage: string): never {
  throw createError({ statusCode, statusMessage })
}

function parseRequest(value: unknown): MarketplaceAccountSettingsInput {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    fail(400, 'The account settings request must be an object.')
  }

  const body = value as RecordValue
  const unsupported = Object.keys(body).find((key) => !allowedFields.has(key))
  if (unsupported) {
    fail(
      400,
      `The account settings request contains an unsupported field: ${unsupported}.`
    )
  }
  if (typeof body.delivery_address !== 'string') {
    fail(400, 'Delivery address must be text.')
  }

  const deliveryAddress = body.delivery_address.trim()
  if (deliveryAddress.length > 500) {
    fail(400, 'Delivery address is too long.')
  }

  return {
    delivery_address: deliveryAddress,
  }
}

export default defineEventHandler(async (event) => {
  const { uid, appId, db, requireMembership } = await marketplaceAccount(event)
  const input = parseRequest(await readBody(event))
  const profileRef = db.doc(marketplaceProfilePath(uid))
  const appStateRef = db.doc(marketplaceProfileAppStatePath(uid))

  await db.runTransaction(async (transaction) => {
    await requireMembership(transaction)
    const [profile, appState] = await Promise.all([
      transaction.get(profileRef),
      transaction.get(appStateRef),
    ])
    const stamp = { by: uid, at: FieldValue.serverTimestamp() }

    if (!profile.exists) {
      transaction.create(profileRef, {
        kind: MARKETPLACE_PROFILE_KIND,
        created: stamp,
        updated: stamp,
      })
    }
    transaction.set(
      appStateRef,
      {
        profile_kind: MARKETPLACE_PROFILE_KIND,
        app_id: appId,
        delivery_address: input.delivery_address || FieldValue.delete(),
        ...(!appState.exists
          ? { created: { ...stamp, app_id: appId } }
          : {}),
        updated: stamp,
      },
      { merge: true }
    )
  })

  const settings: MarketplaceAccountSettings = {
    delivery_address: input.delivery_address,
  }

  return {
    ok: true,
    settings,
  }
})
