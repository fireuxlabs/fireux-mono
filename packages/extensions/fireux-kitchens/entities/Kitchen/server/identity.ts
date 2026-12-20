// packages/extensions/fireux-kitchens/entities/Kitchen/server/identity.ts
import type { DocumentData } from 'firebase-admin/firestore'
import { isCurrency } from 'fireux-core/currency'
import type { KitchenIdentity } from '../shared/kitchen.model'

export function readKitchenIdentity(kitchen: DocumentData): KitchenIdentity {
  // Older Kitchens can still supply individual identity fields at the root.
  const { identity } = kitchen
  const source = identity?.logo ?? kitchen.logo_image
  const currency = identity?.currency ?? kitchen.currency
  const visible = identity?.visible ?? kitchen.visible
  const color = identity?.logoBackgroundColor
  const logo = typeof source === 'string' ? URL.parse(source) : null
  const logoImage = logo?.protocol === 'https:' && logo.host === 'firebasestorage.googleapis.com'
    && !logo.username && !logo.password ? logo.href : undefined

  return {
    ...(logoImage && { logo: logoImage }),
    ...(typeof color === 'string' && { logoBackgroundColor: color }),
    ...(isCurrency(currency) && { currency }),
    visible: visible === true,
  }
}
