// packages/extensions/fireux-portfolios/server/api/portfolio/[id]/currency.post.ts
import { workspaceCurrency } from 'fireux-workspace/server/currency'
import { toPortfolioRead } from '../../../../entities/Portfolio/server/read'

export default workspaceCurrency('portfolio', 'portfolios', toPortfolioRead)
