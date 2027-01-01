// projects/fireux/fireux-app/app/middleware/workspace-entry.global.ts
export default defineNuxtRouteMiddleware(to => {
  if (import.meta.server || useNuxtApp().isHydrating) return
  if (to.path !== '/workspace' && to.path !== '/workspace/identity') return
  // A public landing session deliberately starts without guest Auth.
  if (useRuntimeConfig().public.firebaseClient?.anonymous === false && !useAuth().user.value) {
    return navigateTo(to.fullPath, { external: true })
  }
})
