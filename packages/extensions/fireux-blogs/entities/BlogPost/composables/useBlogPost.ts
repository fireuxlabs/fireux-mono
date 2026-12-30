// packages/extensions/fireux-blogs/entities/BlogPost/composables/useBlogPost.ts
import type { MaybeRefOrGetter } from 'vue'

export function useBlogPost() {
  function collection() {
    return useFetch('/api/blog-post', { key: 'blog-post:collection', credentials: 'omit', retry: 0 })
  }

  function detail(source: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(source))
    const url = () => `/api/blog-post/${encodeURIComponent(id.value ?? '')}` as const
    return useFetch(url, {
      enabled: () => isFirestoreDocumentId(id.value),
      credentials: 'omit',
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
