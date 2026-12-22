// packages/extensions/fireux-businesses/entities/Business/server/mutation-targets.ts
import { defineFirestoreMutationTarget, assertFirestoreMutationSegment } from 'fireux-core/runtime/utils/firestore-mutations/target-definition'
export const BUSINESS_MUTATION_TARGETS = {
  businesses: defineFirestoreMutationTarget({
    key: 'businesses', lane: 'server', verbs: ['create', 'update'],
    database: { kind: 'runtime' }, collectionPath: 'businesses',
  }),
}
export const businessAccessCollection = (appId: string) =>
  `business_access/${assertFirestoreMutationSegment(appId, 'App id')}/users`
export const serverBusinessAccessTarget = (appId: string) => defineFirestoreMutationTarget({
  key: 'business.access', lane: 'server', verbs: ['create', 'update'],
  database: { kind: 'runtime' }, collectionPath: businessAccessCollection(appId),
})
