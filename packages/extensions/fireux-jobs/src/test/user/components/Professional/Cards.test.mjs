import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { compileFunction } from 'node:vm'
import * as Vue from 'vue'
import { renderToString } from 'vue/server-renderer'
import { compileScript, parse } from 'vue/compiler-sfc'
import ts from 'typescript'

const runtime = new URL('../../../../runtime/', import.meta.url)
function card(name) {
  const filename = new URL(
    `user/components/Professional/Cards/${name}.vue`,
    runtime
  ).pathname
  const { descriptor } = parse(readFileSync(filename, 'utf8'), { filename })
  const script = compileScript(descriptor, {
    id: filename,
    inlineTemplate: true,
  })
  const code = ts.transpileModule(script.content, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText
  const exports = {}
  compileFunction(code, ['require', 'exports'])((id) => {
    if (id === 'vue') return Vue
    throw new Error(`Unexpected import: ${id}`)
  }, exports)
  return exports.default
}

test('Professional Preview preserves its preferred image, supplied content and action forwarding', async () => {
  let activate
  let actions = 0
  const app = Vue.createSSRApp(card('Preview'), {
    to: '/professionals/alex',
    avatarUrl: '/fallback.jpg',
    image: '/portrait.jpg',
    displayName: 'Alex Professional',
    handle: 'alex',
    title: 'Head chef',
    badges: ['Available'],
    summary: 'Hospitality experience',
    link: true,
    onAction: () => actions++,
  })
  app.component('UserProfileDirectoryCard', {
    props: ['displayName', 'avatarUrl', 'headline', 'summary', 'to', 'link'],
    emits: ['action'],
    setup(props, { emit }) {
      activate = () => emit('action')
      return () =>
        Vue.h('a', { href: props.link ? props.to : undefined }, [
          Vue.h('img', { src: props.avatarUrl, alt: props.displayName }),
          props.displayName,
          props.headline,
          props.summary,
        ])
    },
  })
  const html = await renderToString(app)
  assert.match(html, /href="\/professionals\/alex"/)
  assert.match(html, /src="\/portrait.jpg"/)
  for (const text of [
    'Alex Professional',
    'Head chef',
    'Hospitality experience',
  ])
    assert.ok(html.includes(text), text)
  activate()
  assert.equal(actions, 1)
})
