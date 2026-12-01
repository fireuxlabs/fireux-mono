const storageKey = 'misebox:kitchen-selection'
type Selection = { uid: string; id: string }

export function useKitchenSelection() {
  return useState<Selection | null>(storageKey, () => null)
}

export function restoreKitchenSelection(uid: string | undefined) {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) ?? 'null') as Partial<Selection> | null
    if (uid && saved?.uid === uid && typeof saved.id === 'string' && saved.id && !saved.id.includes('/')) {
      return { id: saved.id, uid }
    }
    sessionStorage.removeItem(storageKey)
  } catch {
    // Storage can be unavailable. Selection still works through in-memory state.
  }
  return null
}

export function persistKitchenSelection(selection: Selection | null) {
  try {
    if (selection) sessionStorage.setItem(storageKey, JSON.stringify(selection))
    else sessionStorage.removeItem(storageKey)
  } catch {
    // Selection remains available in this tab until reload.
  }
}
