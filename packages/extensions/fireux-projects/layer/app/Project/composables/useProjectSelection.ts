// packages/extensions/fireux-projects/layer/app/Project/composables/useProjectSelection.ts
const storageKey = 'fireux:project-selection'
type Selection = { uid: string; id: string }

export function useProjectSelection() {
  return useState<Selection | null>(storageKey, () => null)
}

export function syncProjectSelection(session: Pick<NonNullable<ReturnType<typeof useAuth>>, 'ready' | 'user'>) {
  if (import.meta.server) return

  const selection = useProjectSelection()
  watch([session.ready, () => session.user.value?.uid], ([ready, uid]) => {
    if (ready) selection.value = restoreSelection(uid)
  }, { immediate: true, flush: 'sync' })

  watch(selection, (selected) => {
    try {
      if (selected) sessionStorage.setItem(storageKey, JSON.stringify(selected))
      else sessionStorage.removeItem(storageKey)
    } catch {
      // The selection remains usable in memory until reload.
    }
  }, { flush: 'sync' })
}

function restoreSelection(uid: string | undefined): Selection | null {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) ?? 'null') as Partial<Selection> | null
    if (uid && saved?.uid === uid && typeof saved.id === 'string' && saved.id && !saved.id.includes('/')) {
      return { id: saved.id, uid }
    }
  } catch {
    // Storage can be unavailable. Selection still works through in-memory state.
  }

  try {
    sessionStorage.removeItem(storageKey)
  } catch {
    // Storage can be unavailable.
  }
  return null
}
