// packages/extensions/fireux-workspace/app/composables/useWorkspace.ts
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
  }
}
