// packages/extensions/fireux-workspace/app/composables/useWorkspace.ts
import type { ComputedRef, InjectionKey } from 'vue'

export const workspaceGreetingKey: InjectionKey<ComputedRef<string>> = Symbol('workspaceGreeting')

declare module 'vue-router' {
  interface RouteMeta {
    workspaceGreeting?: string
  }
}

export function useWorkspace(entity?: string) {
  return { greeting: entity ? `Hello ${entity} Workspace` : 'Hello Workspace' }
}
