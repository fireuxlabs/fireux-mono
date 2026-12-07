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

export function useWorkspace<Entity extends WorkspaceSelection>(getEntities?: () => readonly Entity[] | null | undefined) {
  const auth = useAuth()
  const user = useUser()
  const appUser = useAppUser()
  const selection = useWorkspaceSelection()
  const entities = computed(() => getEntities?.() ?? [])
  const selectedId = computed({
    get: () => selection.value?.id,
    set: id => select(entities.value.find(entity => entity.id === id)),
  })
  const selectedEntity = computed(() => entities.value.find(entity => entity.id === selectedId.value))
  const tabs = computed(() => entities.value.map(({ id, name }) => ({ label: name, value: id })))

  function select(entity?: WorkspaceSelection) {
    selection.value = entity && { id: entity.id, name: entity.name }
  }

  if (getEntities) {
    watch(entities, entries => select(selectedEntity.value ?? entries[0]), { immediate: true })
    onScopeDispose(() => select())
  }

  return {
    auth,
    user,
    appUser,
    selectedId,
    selectedEntity,
    tabs,
  }
}
