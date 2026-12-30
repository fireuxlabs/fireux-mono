// packages/extensions/fireux-blogs/entities/BlogPost/composables/useBlogPost.ts
import type { MaybeRefOrGetter } from 'vue'
import type { BlogPostCreate, BlogPostUpdate } from '../shared/blog-post.model'

export function useBlogPost() {
  const { $firebaseFetch } = useNuxtApp()
  const path = (id: string) => `/api/blog-post/${encodeURIComponent(id)}` as const

  function collection() {
    return useFetch('/api/blog-post', { key: 'blog-post:collection', credentials: 'omit', retry: 0 })
  }

  function detail(source: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(source))
    return useFetch(() => path(id.value ?? ''), {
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

  async function create(input: BlogPostCreate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    return $firebaseFetch('/api/blog-post', { method: 'POST', body: input, signal })
  }

  async function update(id: string, changes: BlogPostUpdate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    const saved = await $firebaseFetch(path(id), { method: 'PATCH', body: changes, signal })
    if (saved.id !== id) throw new Error('Unexpected BlogPost response.')
    return saved
  }

  return { read, create, update }
}
