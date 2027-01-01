// packages/extensions/fireux-portfolios/entities/Portfolio/composables/usePortfolioWorkspace.ts
import { portfolioIdentityFields } from '../shared/portfolio.model'

export function usePortfolioWorkspace() {
  const { entity: portfolio, status, refresh } = useWorkspaceRecord('portfolio', portfolioIdentityFields)
  const { create, update } = usePortfolio()
  return { portfolio, fields: portfolioIdentityFields, status, refresh, create, update }
}

export function useWorkspaceIdentity() {
  const { portfolio, ...actions } = usePortfolioWorkspace()

  const identity = computed(() => portfolio.value && {
    name: portfolio.value.name,
    avatar: { icon: 'i-lucide-house' },
  })
  return { identity, entity: portfolio, label: 'Portfolio', ...actions }
}
