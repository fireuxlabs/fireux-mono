// projects/fireux/sproochli/server/utils/tools/types.ts
export type SproochliToolId = 'language-trigger' | 'menu'

export type SproochliToolContract = {
  id: SproochliToolId
  provider: 'sproochli'
  messageSource: 'sproochli'
  title: string
  description: string
  endpoints?: { resolve: string }
  inputs: string[]
  outputs: string[]
}
