// packages/extensions/fireux-portfolios/entities/Portfolio/shared/portfolio.model.ts
export type Portfolio = {
  name: string
  description: string
  identity?: { logo?: string }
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
}
