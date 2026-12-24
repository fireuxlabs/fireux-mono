// packages/extensions/fireux-workspace/app/types/navigation.d.ts
declare module '#app' {
  interface PageMeta {
    navigation?: { label: string; icon: string; order: number; group?: string }
  }
}

export {}
