import {
  readItemChoiceGroups,
} from '../../runtime/kitchen/utils/item-choices.ts'
import { normalizeItemChoiceGroups } from '../../runtime/kitchen/utils/item-choices.ts'
import { normalizeItemSellingTerms } from '../../runtime/kitchen/utils/item-selling-terms.ts'
import { readFileSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
import { compileFunction } from 'node:vm'
const source = readFileSync(
  new URL('../../runtime/kitchen/utils/item-pricing.ts', import.meta.url),
  'utf8'
)
  .replace(/^import[\s\S]*?from ['"][^'"]+['"];?\n/gm, '')
  .replace(/^export \{[^\n]+from [^\n]+\n/gm, '')
  .replace(/^export /gm, '')
export const itemPricingHelpers = compileFunction(
  stripTypeScriptTypes(source) +
    ';return {normalizeItemChoiceGroups,normalizeItemPriceOptions,normalizeItemAddOns,normalizeItemPricingPatch,readItemPricing,readStoredItemPricing,readItemSellingTerms,normalizeItemSellingTerms}',
  [
    'normalizeSlug',
    'normalizeItemChoiceGroups',
    'readItemChoiceGroups',
    'normalizeItemSellingTerms',
  ]
)(
  (value) =>
    String(value || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, ''),
  normalizeItemChoiceGroups,
  readItemChoiceGroups,
  normalizeItemSellingTerms
)
