// packages/extensions/fireux-workspace/app/composables/useWorkspace.ts
import type { InjectionKey } from 'vue'

const workspaceKey: InjectionKey<ReturnType<typeof provideWorkspace>> = Symbol('workspace')

export function provideWorkspace() {
  const workspace = {
    auth: useAuth(),
    user: useUser(),
    appUser: useAppUser(),
  }
  provide(workspaceKey, workspace)
  return workspace
}

export function useWorkspace() {
  const workspace = inject(workspaceKey, null)
  if (!workspace) throw new Error('useWorkspace() requires an ancestor that calls provideWorkspace().')
  return workspace
}
