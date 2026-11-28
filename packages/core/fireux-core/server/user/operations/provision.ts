import { FieldValue, type Firestore, type WithFieldValue } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { USER_CREATION_CONSENT } from '../../../shared/utils/user-creation-consent'
import type { UserDocument } from '../models/user.model'

export async function provisionUser(db: Firestore, uid: string, input: unknown) {
  const { handle, display_name, terms_version, privacy_version } =
    (input ?? {}) as Record<string, unknown>
  if (terms_version !== USER_CREATION_CONSENT.terms ||
    privacy_version !== USER_CREATION_CONSENT.privacy) {
    throw createError({ statusCode: 400, statusMessage: 'Current Terms and Privacy consent required' })
  }
  if (typeof handle !== 'string' || !/^[a-z0-9][a-z0-9-]{2,29}$/.test(handle)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid handle' })
  }
  if (typeof display_name !== 'string' || !display_name.trim() || display_name.trim().length > 80) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid display name' })
  }

  const users = db.collection('users')
  const user = users.doc(uid)
  const reservation = db.collection('user_handles').doc(handle)
  const consent = user.collection('private').doc('consent')
  const conflicts = users.where('handle', '==', handle).limit(1)
  const fields = { handle, display_name: display_name.trim(), bio: '', avatar: '' }

  await db.runTransaction(async (transaction) => {
    const [existing, reserved, existingConsent, matching] = await Promise.all([
      transaction.get(user),
      transaction.get(reservation),
      transaction.get(consent),
      transaction.get(conflicts),
    ])
    if (existing.exists || existingConsent.exists) {
      throw createError({ statusCode: 409, statusMessage: 'User profile or consent already exists' })
    }
    if (reserved.exists || !matching.empty) {
      throw createError({ statusCode: 409, statusMessage: 'Handle is already in use' })
    }

    const at = FieldValue.serverTimestamp()
    transaction.create(user, {
      ...fields,
      created: { at, by: uid },
      updated: { at, by: uid },
    } satisfies WithFieldValue<UserDocument>)
    transaction.create(reservation, { uid })
    transaction.create(consent, {
      terms: { version: terms_version, accepted_at: at },
      privacy: { version: privacy_version, acknowledged_at: at },
    })
  })

  return { id: uid, ...fields }
}
