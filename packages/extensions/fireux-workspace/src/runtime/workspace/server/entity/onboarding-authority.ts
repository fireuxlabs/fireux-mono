// packages/extensions/fireux-workspace/src/runtime/workspace/server/entity/onboarding-authority.ts
import { createError } from 'h3'
import type { H3Event } from 'h3'
import { useFireUXConfig } from 'fireux-core/runtime/app/composables/config/FireUXConfig'
import { requireFirestoreDocumentId } from 'fireux-core/runtime/server/utils/ids/path'
import { resolveWorkspaceCanCreate } from '../../utils/policy'
import { resolveFireuxEntityManagementForApp } from 'fireux-core/runtime/app/utils/entity-management'

export type WorkspaceEntityMemberRole = 'admin' | 'user' | 'dev'

export function resolveWorkspaceEntityOnboardingPolicy(
  event: H3Event,
  family: string
) {
  const fireux = useFireUXConfig(event)
  const appId = requireFirestoreDocumentId(fireux.appId, 'Runtime App id')
  const ecosystem = requireFirestoreDocumentId(
    fireux.ecosystem,
    'Ecosystem key'
  )
  return {
    appId,
    appRole: fireux.role,
    developerId: fireux.developerId || '',
    ecosystem,
    management: resolveFireuxEntityManagementForApp(
      fireux.role,
      appId,
      ecosystem
    ),
    canCreate: resolveWorkspaceCanCreate(
      fireux.role,
      fireux.workspaceConfig,
      family
    ),
  }
}

const text = (value: unknown) => String(value ?? '').trim()

function fail(statusCode: number, statusMessage: string): never {
  throw createError({ statusCode, statusMessage })
}

export function requireWorkspaceEntityMemberRole(input: {
  exists: boolean
  role: unknown
  entityLabel: string
}): WorkspaceEntityMemberRole {
  const role = text(input.role)
  if (
    !input.exists ||
    (role !== 'admin' && role !== 'user' && role !== 'dev')
  ) {
    fail(
      403,
      `Current App membership is required to onboard a ${input.entityLabel}.`
    )
  }
  return role
}
