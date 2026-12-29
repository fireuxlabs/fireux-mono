// projects/fireux/sproochli/server/utils/sproochliTools.ts
import { setResponseHeaders, type H3Event } from 'h3'
import { languageTriggerTool } from './tools/language-trigger'
import { menuTool } from './tools/menu'
import type { SproochliToolId } from './tools/types'

const tools = { 'language-trigger': languageTriggerTool, menu: menuTool }

export function sproochliToolResponse(event: H3Event, id: SproochliToolId) {
  setSproochliToolHeaders(event)
  return { ok: true, tool: tools[id] }
}

export function setSproochliToolHeaders(event: H3Event) {
  setResponseHeaders(event, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
  })
}

export function setSproochliPrivateToolHeaders(event: H3Event) {
  setResponseHeaders(event, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'private, no-store',
  })
}
