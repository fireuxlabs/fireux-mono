export function usePortfolioWorkspace(mode?: 'enter') {
  const workspace = useWorkspace('portfolio', mode)
  const portfolioId = workspace.entityId
  const portfolioDetail = usePortfolio().detail(portfolioId)

  return { workspace, portfolioId, portfolioDetail, portfolio: portfolioDetail.data }
}
