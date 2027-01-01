// packages/extensions/fireux-portfolios/entities/Portfolio/shared/portfolio.model.ts
import type { IdentityText } from 'fireux-workspace/identity'

export const portfolioIdentityFields = {
  portfolio_type: 'Portfolio type',
  investment_focus: 'Investment focus',
}

export type Portfolio = {
  name: string
  description: string
  identity?: IdentityText<typeof portfolioIdentityFields> & { logo?: string; currency?: string }
}

export type PortfolioCreate = {
  name: string
  description?: string
}

export type PortfolioRead = {
  id: string
  name: string
  description: string
}

export type PortfolioUpdate = {
  name?: string
  description?: string
  identity?: IdentityText<typeof portfolioIdentityFields>
}
