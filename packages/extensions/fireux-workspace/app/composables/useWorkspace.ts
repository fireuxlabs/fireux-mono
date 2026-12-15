// packages/extensions/fireux-workspace/app/composables/useWorkspace.ts
import { inject, provide, type InjectionKey } from 'vue'

interface Workspace {
  auth: ReturnType<typeof useAuth>
  appUserDetail: ReturnType<ReturnType<typeof useAppUser>['detail']>
}

const workspaceKey: InjectionKey<Workspace> = Symbol('workspace')

export function provideWorkspace(): Workspace {
  const workspace = {
    auth: useAuth(),
    appUserDetail: useAppUser().detail(),
  }
  provide(workspaceKey, workspace)
  return workspace
}

export function useWorkspace() {
  const workspace = inject(workspaceKey, null)
  if (!workspace) throw new Error('useWorkspace() requires an ancestor that calls provideWorkspace().')
  return workspace
}
