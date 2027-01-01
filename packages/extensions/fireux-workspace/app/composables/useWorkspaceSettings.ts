// packages/extensions/fireux-workspace/app/composables/useWorkspaceSettings.ts
export function useWorkspaceSettings() {
  const context = inject<ReturnType<typeof useWorkspaceIdentity> | undefined>('workspaceIdentity', undefined)
  return computed(() => {
    const identity = context?.entity.value?.identity
    return { locale: identity?.locale ?? 'en-GB', timeZone: identity?.time_zone }
  })
}

// Re-evaluate the operating day on minute boundaries, including DST transitions.
export function useWorkspaceToday() {
  const settings = useWorkspaceSettings()
  const day = computed(() => new Intl.DateTimeFormat('sv-SE', { timeZone: settings.value.timeZone }))
  const now = ref<number>()
  let timer: ReturnType<typeof setTimeout>
  function tick() {
    now.value = Date.now()
    timer = setTimeout(tick, 60000 - now.value % 60000)
  }
  onMounted(tick)
  onBeforeUnmount(() => clearTimeout(timer))
  return computed(() => now.value === undefined ? '' : day.value.format(now.value))
}
