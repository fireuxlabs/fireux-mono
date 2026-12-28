// packages/extensions/fireux-products/app/composables/useProduct.ts
import type { MaybeRefOrGetter } from 'vue'

export function useProduct() {
  function collection() {
    return useFetch('/api/product', { retry: 0 })
  }

  function detail(source: MaybeRefOrGetter<string | undefined>) {
    const id = toRef(source)
    return useFetch(() => `/api/product/${encodeURIComponent(id.value ?? '')}` as const, {
      enabled: () => !!id.value && id.value !== '.' && id.value !== '..',
      retry: 0,
    })
  }

  function read(): ReturnType<typeof collection>
  function read(id: MaybeRefOrGetter<string | undefined>): ReturnType<typeof detail>
  function read(...args: [] | [MaybeRefOrGetter<string | undefined>]) {
    return args.length ? detail(args[0]) : collection()
  }

  return { read }
}
