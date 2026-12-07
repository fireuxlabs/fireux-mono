// packages/extensions/fireux-workspace/app/composables/useWorkspace.ts
import type { InjectionKey, Ref } from 'vue'
import type { ButtonProps, DropdownMenuItem, NavigationMenuItem } from '@nuxt/ui'

type Selection = { uid: string; id: string }
type Entity = { id: string; name: string }

export type WorkspaceContent = {
  entity: Readonly<Ref<Entity | null | undefined>>
  navigation: Readonly<Ref<NavigationMenuItem[]>>
  pending: Readonly<Ref<boolean>>
  error: Readonly<Ref<unknown>>
  emptyTitle: string
  emptyActions: ButtonProps[]
  label: string
  useSwitcher: () => Readonly<Ref<DropdownMenuItem[] | undefined>>
}

type WorkspaceOptions = {
  selectionKey: string
  requiresEntity: () => boolean
  entityFromRoute: () => boolean
}

const workspaceKey: InjectionKey<ReturnType<typeof createWorkspace>> = Symbol('workspace')

export function useWorkspace(options?: WorkspaceOptions) {
  if (!options) return inject(workspaceKey, undefined) ?? createWorkspace()

  const workspace = createWorkspace(options)
  provide(workspaceKey, workspace)
  return workspace
}

function createWorkspace(options?: WorkspaceOptions) {
  const auth = useAuth()
  const route = useRouter().currentRoute
  const selectionKey = options?.selectionKey
  const selection = selectionKey
    ? useState<Selection | null>(selectionKey, () => null)
    : ref<Selection | null>(null)
  const hydrated = ref(!options || (import.meta.client && !useNuxtApp().isHydrating))
  if (!hydrated.value) onNuxtReady(() => { hydrated.value = true })

  // A new key cannot replace the server-rendered tree while Nuxt is hydrating it.
  const accountId = computed(() => hydrated.value ? auth?.accountId.value : undefined)
  const savedId = computed(() => selection.value?.uid === accountId.value ? selection.value?.id : undefined)
  const requiresEntity = computed(() => options?.requiresEntity() ?? false)
  const entityFromRoute = computed(() => options?.entityFromRoute() ?? false)
  const id = computed(() => {
    if (!requiresEntity.value) return
    if (!entityFromRoute.value) return savedId.value
    return typeof route.value.params.id === 'string' ? route.value.params.id : undefined
  })
  const layoutKey = computed(() => options
    ? JSON.stringify([accountId.value, id.value, route.value.matched[0]?.path])
    : undefined)

  function saveSelection(value: Selection | null) {
    selection.value = value
    if (!selectionKey || import.meta.server) return
    try {
      if (value) sessionStorage.setItem(selectionKey, JSON.stringify(value))
      else sessionStorage.removeItem(selectionKey)
    } catch {
      // Selection remains usable in memory.
    }
  }

  if (selectionKey && import.meta.client) {
    watch([() => hydrated.value && auth?.ready.value, accountId], ([ready, uid]) => {
      if (!ready) return
      try {
        const saved = JSON.parse(sessionStorage.getItem(selectionKey) ?? 'null') as Partial<Selection> | null
        if (uid && saved?.uid === uid && typeof saved.id === 'string' && saved.id && !saved.id.includes('/')) {
          selection.value = { uid, id: saved.id }
          return
        }
      } catch {
        // A stored selection is optional.
      }
      saveSelection(null)
    }, { immediate: true, flush: 'sync' })
  }

  function select(entityId: string, entities: readonly Entity[] | null | undefined, uid: string | undefined) {
    if (!uid || uid !== accountId.value || !entities?.some(entity => entity.id === entityId)) return false
    saveSelection({ uid, id: entityId })
    return true
  }

  function reconcile(entities: readonly Entity[] | null | undefined, uid: string | undefined) {
    if (uid && uid === accountId.value && savedId.value && !entities?.some(entity => entity.id === savedId.value)) {
      saveSelection(null)
    }
  }

  function switcher(entities: Readonly<Ref<readonly Entity[] | null | undefined>>) {
    const uid = accountId.value
    return computed<DropdownMenuItem[] | undefined>(() => {
      if (entityFromRoute.value || !requiresEntity.value) return
      const activeId = id.value
      return (entities.value ?? []).filter(entity => entity.id !== activeId).map(entity => ({
        label: entity.name,
        onSelect: () => {
          if (id.value === activeId && !entityFromRoute.value) select(entity.id, entities.value, uid)
        },
      }))
    })
  }

  function contentState(content?: WorkspaceContent) {
    return computed(() => {
      if (!content || !requiresEntity.value || content.entity.value) return 'ready'
      if (content.pending.value) return 'loading'
      return content.error.value ? 'error' : 'empty'
    })
  }

  return { auth, accountId, id, layoutKey, requiresEntity, entityFromRoute, select, reconcile, switcher, contentState }
}
