import { BUSINESS_MUTATION_TARGETS } from 'fireux-businesses/entities/Business/server/mutation-targets'
import { normalizeSupplier } from '../../shared/normalize-supplier'
import {
  createMembershipAccess,
  readMembershipAccessIds,
} from 'fireux-core/runtime/app/utils/membership/membership-access'
import { serverSupplierAccessTarget } from '../../shared/access'
// Supplier atomic onboarding binds the root Supplier and its exact Team member.
import { createError, type H3Event } from 'h3'
import { useFireUXConfig } from 'fireux-core/runtime/app/composables/config/FireUXConfig'
import { resolveAppUserAccess } from 'fireux-core/runtime/app/utils/membership/access'
import { hasAppSubscriptionCapacity } from 'fireux-core/runtime/app/utils/app-subscription-capacity'
import {
  readFireuxEntityManagement,
  resolveFireuxEntityManagementAppId,
} from 'fireux-core/runtime/app/utils/entity-management'
import type { FireuxEntityManagement } from 'fireux-core/runtime/types/entity-management'
import { requireFirebaseBearerUser } from 'fireux-core/runtime/server/utils/auth/bearer'
import { runGuardedServerTransaction } from 'fireux-core/runtime/server/utils/firestore-mutations/server-transaction'
import { requireFirestoreDocumentId } from 'fireux-core/runtime/server/utils/ids/path'
import {
  requireWorkspaceEntityMemberRole,
  resolveWorkspaceEntityOnboardingPolicy,
} from 'fireux-workspace/runtime/workspace/server/entity/onboarding-authority'
import { serverAuditStamp } from 'fireux-core/runtime/server/utils/records/stamps'
import {
  SUPPLIER_MUTATION_TARGETS,
  serverSupplierTeamMembersTarget,
} from '../mutation-targets'
import { PLACE_MUTATION_TARGETS } from 'fireux-places/runtime/place/server/mutation-targets'
import { serverAppUsersTarget } from 'fireux-core/runtime/app/server/membership/mutation-targets'
import { buildSupplierTeamMemberRecord } from '../team/member-record'
import { normalizeSlug } from 'fireux-core/runtime/utils/slug/normalize-slug'
import { normalizeBusiness } from 'fireux-businesses/entities/Business/shared/normalize-business'
import { normalizePlace } from 'fireux-places/runtime/place/utils/normalize-place'
import type {
  SupplierOnboardingAction,
  SupplierOnboardingCompleteResult,
} from '../../shared/supplier-onboarding.model.ts'

type MemberRole = 'admin' | 'user' | 'dev'

type RuntimePolicy = {
  appId: string
  ecosystem: string
  management: Exclude<FireuxEntityManagement, { mode: 'root' }>
  canCreate: boolean
}

const text = (value: unknown) => String(value ?? '').trim()

function fail(statusCode: number, statusMessage: string): never {
  throw createError({ statusCode, statusMessage })
}

function request(value: unknown) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    fail(400, 'Supplier onboarding request must be an object.')
  }

  const source = value as Record<string, unknown>
  const supported = new Set(['supplier_id', 'organization_name', 'business_id'])
  const unsupported = Object.keys(source).find((key) => !supported.has(key))
  if (unsupported) {
    fail(400, `Supplier onboarding contains unsupported field: ${unsupported}.`)
  }
  for (const key of supported) {
    if (source[key] !== undefined && typeof source[key] !== 'string')
      fail(400, 'Supplier onboarding fields must be strings.')
  }
  return source
}

function runtimePolicy(event: H3Event): RuntimePolicy {
  return resolveWorkspaceEntityOnboardingPolicy(event, 'supplier')
}

function memberRole(exists: boolean, value: unknown): MemberRole {
  return requireWorkspaceEntityMemberRole({
    exists,
    role: value,
    entityLabel: 'Supplier',
  })
}

function readRootManagement(value: Record<string, unknown>) {
  if (
    Object.hasOwn(value, 'app_scope') ||
    Object.hasOwn(value, 'app_scope_state') ||
    Object.hasOwn(value, 'app_scope_app_id')
  ) {
    fail(409, 'Supplier contains retired management fields.')
  }
  const management = readFireuxEntityManagement(value.management)
  if (!management) fail(409, 'Supplier management is missing or invalid.')
  return management
}

function resolveAction(input: {
  root: Record<string, unknown> | null
  associated: boolean
  role: MemberRole
  canCreate: boolean
  appId: string
  ecosystem: string
}): SupplierOnboardingAction {
  if (!input.root) {
    if (!input.canCreate) {
      fail(403, 'Supplier creation is disabled for this App.')
    }
    return 'create'
  }

  const management = readRootManagement(input.root)
  const managementAppId = resolveFireuxEntityManagementAppId(
    management,
    input.ecosystem
  )
  if (management.mode !== 'root' && managementAppId !== input.appId) {
    fail(409, 'This Supplier is already attached to another App.')
  }
  if (!input.associated) {
    if (input.role !== 'admin' && input.role !== 'dev') {
      fail(403, 'An App admin must connect the Supplier.')
    }
    return 'connect'
  }

  return 'open'
}

function newSupplierRoot(
  policy: RuntimePolicy,
  uid: string,
  supplierId: string,
  businessId: string
): Record<string, unknown> {
  return {
    management: policy.management,
    business_id: businessId,
    identity: { slug: supplierId, status: 'active', visibility: true },
    catalogue: { mode: 'directory_only' },
    delivery: { areas: [] },
    created: serverAuditStamp({ by: uid }),
    updated: serverAuditStamp({ by: uid }),
  }
}

export async function completeSupplierOnboarding(
  event: H3Event,
  input: unknown
): Promise<SupplierOnboardingCompleteResult> {
  const body = request(input)
  const { uid, decoded } = await requireFirebaseBearerUser(event)
  const subscriptionCapacity = useFireUXConfig(event).subscriptionCapacity
  const policy = runtimePolicy(event)
  const requestedSupplierId = text(body.supplier_id)
  const organizationName = text(body.organization_name)
  const requestedBusinessId = text(body.business_id)
  if (requestedSupplierId && organizationName) {
    fail(400, 'Choose either an existing Supplier or a new organization name.')
  }
  if (!requestedSupplierId && organizationName.length < 2) {
    fail(400, 'Organization name must contain at least 2 characters.')
  }
  if (organizationName.length > 120) {
    fail(400, 'Organization name must contain at most 120 characters.')
  }
  if (requestedSupplierId && requestedBusinessId) {
    fail(400, 'An existing Supplier keeps its stored Business relationship.')
  }
  const newBusinessId = requestedSupplierId
    ? ''
    : requireFirestoreDocumentId(requestedBusinessId, 'Business id')
  const supplierId = requestedSupplierId
    ? requireFirestoreDocumentId(requestedSupplierId, 'Supplier id')
    : requireFirestoreDocumentId(normalizeSlug(organizationName), 'Supplier id')

  const memberships = serverAppUsersTarget(policy.appId)
  const grants = serverSupplierAccessTarget(policy.appId)
  const suppliers = SUPPLIER_MUTATION_TARGETS.suppliers
  const team = serverSupplierTeamMembersTarget(supplierId)

  return runGuardedServerTransaction(suppliers.database, async (mutations) => {
    const [membership, root, teamMember, accessRecord] = await Promise.all([
      mutations.read<Record<string, unknown>>(memberships, uid),
      mutations.read<Record<string, unknown>>(suppliers, supplierId),
      mutations.read<Record<string, unknown>>(team, uid),
      mutations.read<Record<string, unknown>>(grants, uid),
    ])
    const role = memberRole(membership.exists, membership.data?.role)
    if (requestedSupplierId && !root.exists) {
      fail(404, 'Supplier not found.')
    }
    if (!requestedSupplierId && root.exists) {
      fail(409, 'A Supplier with this organization name already exists.')
    }
    if (!root.exists && teamMember.exists) {
      fail(409, 'Supplier Team membership exists without its canonical root.')
    }

    if (root.exists && !normalizeSupplier(supplierId, root.data))
      fail(409, 'Stored Supplier source is invalid.')
    const rootData = root.exists ? root.data || {} : null
    const businessId = rootData
      ? requireFirestoreDocumentId(
          rootData.business_id,
          'Stored Supplier Business id'
        )
      : newBusinessId
    const business = await mutations.read<Record<string, unknown>>(
      BUSINESS_MUTATION_TARGETS.businesses,
      businessId
    )
    const businessRoot = business.exists
      ? normalizeBusiness(businessId, business.data)
      : null
    const locationId = businessRoot?.place_ids[0]
    const place = locationId
      ? await mutations.read(PLACE_MUTATION_TARGETS.places, locationId)
      : null
    if (
      !businessRoot ||
      !locationId ||
      !place?.exists ||
      !normalizePlace(locationId, place.data || {})
    )
      fail(
        409,
        'Supplier onboarding requires a Business with a valid linked location.'
      )
    const supplierIds = readMembershipAccessIds(
      accessRecord.data,
      membership.data
    )
    const access = resolveAppUserAccess(membership.data)
    if (!access.hasMembership)
      fail(409, 'Current App membership has an invalid subscription.')
    const subscription = access.subscription
    if (
      !supplierIds.includes(supplierId) &&
      !hasAppSubscriptionCapacity(
        subscriptionCapacity,
        'supplier',
        subscription,
        supplierIds.length
      )
    ) {
      fail(403, 'Your current subscription has no Supplier places available.')
    }
    const action = resolveAction({
      root: rootData,
      associated: supplierIds.includes(supplierId),
      role,
      canCreate: policy.canCreate,
      appId: policy.appId,
      ecosystem: policy.ecosystem,
    })
    const createdRoot = !root.exists
    const createdTeamMember = !teamMember.exists

    if (createdRoot) {
      mutations.create(
        suppliers,
        supplierId,
        newSupplierRoot(policy, uid, supplierId, businessId)
      )
    } else {
      const management = readRootManagement(rootData || {})
      if (JSON.stringify(management) !== JSON.stringify(policy.management)) {
        mutations.update(suppliers, supplierId, {
          management: policy.management,
          updated: serverAuditStamp({ by: uid }),
        })
      }
    }

    if (createdTeamMember) {
      mutations.create(
        team,
        uid,
        buildSupplierTeamMemberRecord({
          userId: uid,
          name: text(decoded.name) || text(decoded.email) || 'Team member',
        })
      )
    }

    const nextAccess = createMembershipAccess(
      [...new Set([...supplierIds, supplierId])],
      membership.data
    )
    if (accessRecord.exists) mutations.update(grants, uid, nextAccess)
    else mutations.create(grants, uid, nextAccess)

    return {
      ok: true,
      supplier_id: supplierId,
      action,
      created_root: createdRoot,
      created_team_member: createdTeamMember,
    }
  })
}
