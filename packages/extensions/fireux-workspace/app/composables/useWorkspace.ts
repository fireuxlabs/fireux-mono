// packages/extensions/fireux-workspace/app/composables/useWorkspace.ts
export function useWorkspace() {
  const auth = useAuth()
  const appUser = useAppUser()
  return { auth, appUserDetail: appUser.detail(), createAppUser: appUser.create }
}
