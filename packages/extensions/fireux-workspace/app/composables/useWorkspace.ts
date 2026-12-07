// packages/extensions/fireux-workspace/app/composables/useWorkspace.ts
type WorkspaceSelection = { id: string; name: string }

export function useWorkspaceSelection() {
  const accountId = useAuth()?.accountId
  const selection = useState<{ accountId: string; entity: WorkspaceSelection } | null>(
    'workspace-selection', () => null,
  )

  return computed({
    get: () => selection.value?.accountId === accountId?.value ? selection.value?.entity : undefined,
    set: (entity: WorkspaceSelection | undefined) => {
      selection.value = entity && accountId?.value ? { accountId: accountId.value, entity } : null
    },
  })
}

export function useWorkspace(entity?: string) {
  const auth = useAuth()
  const user = useUser()
  const appUser = useAppUser()
  const greeting = entity
    ? `Hello ${entity} Workspace`
    : 'Hello Workspace'

  return {
    auth,
    user,
    appUser,
    greeting,
    selectedEntity: useWorkspaceSelection(),
  }
}
