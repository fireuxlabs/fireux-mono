import { useFirestoreRead } from 'fireux-core/runtime/composables/fireux/firestore/operations/useFirestoreRead'
import { computed, type Ref } from 'vue'
import { PropertyStorage, type Property } from '../../../shared/property.model.ts'
import { canonicalPropertyRoot } from '../../../shared/normalize-property'

const normalizeString = (value: unknown) => String(value ?? '').trim()

export function usePropertyFetch(
  propertyId: string | Ref<string | null | undefined>
) {
  const { firestoreFetchDoc } = useFirestoreRead()
  const resolvedPropertyId = computed(() =>
    normalizeString(
      typeof propertyId === 'string' ? propertyId : propertyId.value
    )
  )
  const collectionPath = computed(() => PropertyStorage.rootCollection)
  const source = firestoreFetchDoc<Property>(collectionPath, resolvedPropertyId)
  const property = computed(() => canonicalPropertyRoot(source.value))
  const schemaError = computed(() =>
    source.value && !property.value
      ? new Error(
          `[fireux-properties] invalid canonical Property root: ${resolvedPropertyId.value}`
        )
      : undefined
  )
  const error = computed(() => source.error.value ?? schemaError.value)
  const outcome = computed(() =>
    schemaError.value ? ('error' as const) : source.outcome.value
  )

  return {
    collectionPath,
    property,
    exists: computed(() => Boolean(property.value)),
    pending: source.pending,
    error,
    outcome,
  }
}
