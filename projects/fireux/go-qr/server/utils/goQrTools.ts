// projects/fireux/go-qr/server/utils/goQrTools.ts
import { setResponseHeaders, type H3Event } from 'h3'
import { docTool } from './tools/doc'
import { textTool } from './tools/text'
import { urlTool } from './tools/url'
import type { GoQrToolId } from './tools/types'

const tools = { doc: docTool, text: textTool, url: urlTool }

export function setGoQrToolHeaders(event: H3Event) {
  setResponseHeaders(event, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
  })
}

export function goQrToolResponse(event: H3Event, id: GoQrToolId) {
  setGoQrToolHeaders(event)
  return { ok: true, tool: tools[id] }
}
