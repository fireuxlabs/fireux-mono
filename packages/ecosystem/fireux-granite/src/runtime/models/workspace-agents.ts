// packages/ecosystem/fireux-granite/src/runtime/models/workspace-agents.ts
import {
  advisoryAgentCapabilities,
  defineFireuxAgentNode,
} from 'fireux-ai/runtime/models/agents/operation-agent'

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
