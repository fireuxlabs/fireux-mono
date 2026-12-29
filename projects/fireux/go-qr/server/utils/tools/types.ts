// projects/fireux/go-qr/server/utils/tools/types.ts
export type GoQrToolId = 'doc' | 'text' | 'url'

export type GoQrToolContract = {
  id: GoQrToolId
  provider: 'go-qr'
  messageSource: 'go-qr'
  title: string
  description: string
  endpoints?: Record<string, string>
  preview?: { base_url: string; path_suffix: string }
}
