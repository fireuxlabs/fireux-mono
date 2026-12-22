// packages/ecosystem/fireux-buenohost/src/runtime/models/workspace-agents.ts
import {
  advisoryAgentCapabilities,
  defineFireuxAgentNode,
} from 'fireux-ai/runtime/models/agents/operation-agent'

export const buenoHostAgent = defineFireuxAgentNode({
  id: 'buenohost.ai',
  name: 'BuenoHostAI',
  parentId: 'CoreAI',
  kind: 'ecosystem',
  contextProviders: [
    { id: 'user.context', owner: 'User', required: false },
    { id: 'buenohost.context', owner: 'Ecosystem', required: false },
  ],
  capabilities: advisoryAgentCapabilities,
  toolIds: [],
  execution: 'shared-inference',
})
