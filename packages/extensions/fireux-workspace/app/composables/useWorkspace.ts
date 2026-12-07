// packages/extensions/fireux-workspace/app/composables/useWorkspace.ts
export function useWorkspace(entity?: string) {
  return { greeting: entity ? `Hello ${entity} Workspace` : 'Hello Workspace' }
}
