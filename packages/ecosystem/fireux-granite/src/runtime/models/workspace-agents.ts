import {
  advisoryAgentCapabilities,
  defineFireuxAgentNode,
  defineFireuxWorkspaceAgent,
} from 'fireux-ai/runtime/models/agents/operation-agent'
import { portfolioCapabilityAgents } from 'fireux-properties/entities/Portfolio/shared/capability-agents'

export const graniteAgent = defineFireuxAgentNode({
  id: 'granite.ai',
  name: 'GraniteAI',
  parentId: 'CoreAI',
  kind: 'ecosystem',
  contextProviders: [
    { id: 'user.context', owner: 'User', required: false },
    { id: 'granite.context', owner: 'Ecosystem', required: false },
  ],
  capabilities: advisoryAgentCapabilities,
  toolIds: [],
  execution: 'shared-inference',
})

export const graniteWorkspaceAgents = [
  defineFireuxWorkspaceAgent({
    id: 'granite.portfolio.ai',
    name: 'PortfolioAI',
    parentId: 'GraniteAI',
    workspaceId: 'portfolio',
    entityTarget: {
      kind: 'Portfolio',
      idParam: 'portfolioId',
      selection: 'required',
      authority: 'portfolio-writer',
    },
    contextProviders: [
      { id: 'user.context', owner: 'User', required: false },
      { id: 'portfolio.identity', owner: 'Portfolio', required: true },
      { id: 'portfolio.context', owner: 'AppPortfolio', required: false },
    ],
    operationAgents: portfolioCapabilityAgents,
  }),
] as const
