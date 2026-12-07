// packages/extensions/fireux-workspace/app/plugins/workspace.ts
export default defineNuxtPlugin(({ vueApp }) => {
  const { currentRoute } = useRouter()
  const greeting = computed(() => currentRoute.value.meta.workspaceGreeting ?? useWorkspace().greeting)
  vueApp.provide(workspaceGreetingKey, greeting)
})
