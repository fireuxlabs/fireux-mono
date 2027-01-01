// packages/extensions/fireux-portfolios/entities/Portfolio/composables/usePortfolioWorkspace.ts
import PortfolioCell from '../components/Cell.vue'
import { portfolioIdentityFields } from '../shared/portfolio.model'

export function usePortfolioWorkspace() {
  const { app } = useAppConfig()
  const { workspace, entityId, refresh } = useWorkspace()
  const { read, create, update } = usePortfolio()
  const id = () => app.workspace === 'portfolio' && workspace.value === 'portfolio' ? entityId.value : undefined
  const { data: portfolio, status } = read(id, 'live')
  return { portfolio, fields: portfolioIdentityFields, status, refresh, create, update }
}

export function useWorkspaceIdentity() {
  const { portfolio, ...actions } = usePortfolioWorkspace()

  const identity = computed(() => portfolio.value && {
    name: portfolio.value.name,
    avatar: { icon: 'i-lucide-house' },
  })
  const Cell = (props: { logoSrc?: string }) => portfolio.value && h(PortfolioCell, { ...props, portfolio: portfolio.value, to: false })
  return { identity, Cell, entity: portfolio, label: 'Portfolio', ...actions }
}
