// packages/extensions/fireux-kitchens/server/kitchen/records/item/update.ts
import { isCurrency } from 'fireux-core/currency'
import { isItemPrice } from 'fireux-core/item'
import { FieldValue, type DocumentReference } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { requireKitchenOwner } from '../../require-owner'
import { readItemInput } from './input'
import { projectItem } from '../../../../shared/Kitchen/records/Item/item.model'

export async function updateItem(reference: DocumentReference, uid: string, id: string, input: unknown) {
  const { identity, kind, priceTerms } = readItemInput(input)
  const item = reference.collection('items').doc(id)
  return reference.firestore.runTransaction(async (transaction) => {
    await requireKitchenOwner(reference, uid, transaction)
    const existing = await transaction.get(item)
    if (!existing.exists) throw createError({ statusCode: 404, statusMessage: 'Item not found' })
    const kitchenId: unknown = existing.get('kitchen_id')
    if (kitchenId != null && kitchenId !== reference.id) {
      throw createError({ statusCode: 409, statusMessage: 'The stored Item belongs to another Kitchen.' })
    }
    const stored = existing.data() ?? {}
    if (priceTerms) {
      const hasSavedChoices = ['choice_groups', 'choiceGroups', 'price_options', 'priceOptions', 'add_ons', 'addOns']
        .some((key) => {
          const value = stored[key]
          return value !== undefined && (!Array.isArray(value) || value.length > 0)
        })
      if (hasSavedChoices || (stored.price !== undefined && !isItemPrice(stored.price)) ||
        (stored.currency_code !== undefined && !isCurrency(stored.currency_code))) {
        throw createError({ statusCode: 409, statusMessage: 'Saved choices or invalid pricing require a separate review.' })
      }
    }
    const changes = {
      ...identity,
      ...(kind !== undefined && { item_kind: kind ?? undefined }),
      ...(priceTerms && { price: priceTerms.price, currency_code: priceTerms.currency_code }),
    }
    transaction.update(item, {
      ...changes,
      ...(kind === null && { item_kind: FieldValue.delete() }),
      ...(priceTerms && {
        price: priceTerms.price ?? FieldValue.delete(),
        currency_code: priceTerms.currency_code ?? FieldValue.delete(),
      }),
    })
    return projectItem(id, { ...stored, ...changes })
  })
}
