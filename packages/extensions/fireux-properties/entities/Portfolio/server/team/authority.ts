import { readMembershipAccessIds } from 'fireux-core/runtime/app/utils/membership/membership-access'
import { serverPortfolioAccessTarget } from '../../shared/access'
import { createError, type H3Event } from 'h3'
import { useFireUXConfig } from 'fireux-core/runtime/app/composables/config/FireUXConfig'
import { readAppUserSubscription } from 'fireux-core/runtime/app/utils/membership/validation'
import { requireFirebaseBearerUser } from 'fireux-core/runtime/server/utils/auth/bearer'
import type { GuardedServerTransaction } from 'fireux-core/runtime/server/utils/firestore-mutations/server-transaction'
import { requireFirestoreDocumentId } from 'fireux-core/runtime/server/utils/ids/path'
import { PORTFOLIO_MUTATION_TARGETS } from '../mutation-targets'
import { serverAppUsersTarget } from 'fireux-core/runtime/app/server/membership/mutation-targets'
import {
  readFireuxEntityManagement,
  resolveFireuxEntityManagementAppId,
} from 'fireux-core/runtime/app/utils/entity-management'

export async function readPortfolioMutationActor(event: H3Event) {
  const fireux = useFireUXConfig(event)
  const runtimeAppId = requireFirestoreDocumentId(
    fireux.appId,
    'Runtime App id'
  )
  const { uid } = await requireFirebaseBearerUser(
    event,
    'Sign in to manage this Portfolio.'
  )
  return {
    runtimeAppId,
    ecosystem: fireux.ecosystem,
    subscriptionCapacity: fireux.subscriptionCapacity,
    uid,
  }
}

export async function requirePortfolioMutationAuthority(
  tx: GuardedServerTransaction,
  actor: Awaited<ReturnType<typeof readPortfolioMutationActor>>,
  portfolioId: string
) {
  const [root, membership, access] = await Promise.all([
    tx.read(PORTFOLIO_MUTATION_TARGETS.portfolios, portfolioId),
    tx.read(serverAppUsersTarget(actor.runtimeAppId), actor.uid),
    tx.read(serverPortfolioAccessTarget(actor.runtimeAppId), actor.uid),
  ])
  if (!root.exists)
    throw createError({
      statusCode: 404,
      statusMessage: 'Portfolio not found.',
    })
  if (
    !membership.exists ||
    !['admin', 'user', 'dev'].includes(String(membership.data?.role))
  ) {
    throw createError({
      statusCode: 403,
      statusMessage:
        'Current App membership is required to manage this Portfolio.',
    })
  }
  if (
    !readMembershipAccessIds(access.data, membership.data).includes(portfolioId)
  ) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Portfolio association is required.',
    })
  }
  const subscription = readAppUserSubscription(membership.data?.subscription)
  if (!subscription) {
    throw createError({
      statusCode: 409,
      statusMessage: 'Current App membership has an invalid subscription.',
    })
  }
  const management = readFireuxEntityManagement(root.data?.management)
  const managedAppId = management
    ? resolveFireuxEntityManagementAppId(management, actor.ecosystem)
    : ''
  if (management?.mode !== 'root' && managedAppId !== actor.runtimeAppId) {
    throw createError({
      statusCode: 409,
      statusMessage: 'Portfolio belongs to another App scope.',
    })
  }
  return { rootData: root.data || {}, subscription }
}
