// packages/extensions/fireux-kitchens/src/runtime/server/api/ingredients/index.get.ts
import {
  defineEventHandler,
  setResponseHeader,
  createError,
  getQuery,
  setResponseHeaders,
} from 'h3'

import { FieldPath } from 'firebase-admin/firestore'

import { getRuntimeFirestore } from 'fireux-core/runtime/server/utils/getRuntimeFirestore'
import { isFirestoreDocumentId } from 'fireux-core/runtime/server/utils/ids/path'
import type { IngredientDirectoryPage } from '../../../ingredient/models/ingredient-directory.model.ts'
import type { Ingredient } from '../../../ingredient/utils/ingredient.ts'
import { normalizeIngredient } from '../../../ingredient/server/normalize.ts'
import { isActiveIngredient, MAX_LIBRARY_SIZE } from '../../../../../entities/Ingredient/server/normalize'

const MAX_EXACT_IDS = 100
const text = (value: unknown) => String(value ?? '').trim()

const exactIds = (value: unknown) => {
  if (value === undefined || value === '') return []
  if (typeof value !== 'string') {
    throw createError({
      statusCode: 400,
      statusMessage: 'Ingredient ids must be a comma-separated string.',
    })
  }
  const ids = [...new Set(value.split(',').map(text).filter(Boolean))]
  if (
    ids.length > MAX_EXACT_IDS ||
    ids.some((id) => !isFirestoreDocumentId(id))
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: `Ingredient ids must contain at most ${MAX_EXACT_IDS} valid ids.`,
    })
  }
  return ids
}

export default defineEventHandler(
  async (event): Promise<IngredientDirectoryPage> => {
    setResponseHeader(event, 'Cache-Control', 'no-store')

    const db = getRuntimeFirestore()
    const ids = exactIds(getQuery(event).ids)
    const documents = ids.length
      ? await db.getAll(...ids.map((id) => db.doc(`ingredients/${id}`)))
      : (
          await db
            .collection('ingredients')
            .orderBy(FieldPath.documentId())
            .limit(MAX_LIBRARY_SIZE + 1)
            .get()
        ).docs

    if (!ids.length && documents.length > MAX_LIBRARY_SIZE) {
      throw createError({
        statusCode: 503,
        statusMessage: 'Ingredient library exceeds the bounded Directory read.',
      })
    }

    const items = documents
      .filter(
        (document) => document.exists && isActiveIngredient(document.data())
      )
      .map(normalizeIngredient)
      .sort((left, right) =>
        (left?.name || '').localeCompare(right?.name || '', undefined, {
          sensitivity: 'base',
        })
      )

    setResponseHeaders(event, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    })
    return {
      items: items.filter((item): item is Ingredient => Boolean(item)),
    }
  }
)
