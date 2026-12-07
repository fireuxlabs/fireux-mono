import { existsSync, readdirSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const repoRoot = fileURLToPath(new URL('../..', import.meta.url))
const assetDirectory = 'public/img/app'
const square = (size) => (width, height) => width === size && height === size
const wordmark = (width, height) => width >= 256 && height >= 64 && width >= height * 3
const pngSizes = {
  'logo.png': square(512),
  'wordmark-light.png': wordmark,
  'wordmark-dark.png': wordmark,
  'cover.png': (width, height) => width >= 1280 && width * 9 === height * 16,
  'thumbnail.png': (width, height) => width === 1200 && height === 630,
  'pwa/icon-192.png': square(192),
  'pwa/icon-512.png': square(512),
}

export function assetAppDirectories(root = repoRoot) {
  const apps = []
  const ignored = new Set(['node_modules', 'app', 'server', 'shared', 'public', 'brand', 'docs'])

  function visit(directory) {
    if (existsSync(join(directory, 'package.json')) && existsSync(join(directory, 'nuxt.config.ts'))) {
      apps.push(directory)
    }
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      if (entry.isDirectory() && !entry.name.startsWith('.') && !ignored.has(entry.name)) {
        visit(join(directory, entry.name))
      }
    }
  }

  visit(join(root, 'projects'))
  return apps.sort()
}

async function readPng(input, validSize) {
  const image = sharp(input)
  const { format, width, height } = await image.metadata()
  if (format !== 'png' || !validSize(width, height)) {
    throw new Error(`Unexpected ${format} image at ${width}×${height}.`)
  }
  await image.stats()
  return { width, height }
}

async function checkFavicon(path) {
  const data = await readFile(path)
  if (data.length < 6 || data.readUInt32LE(0) !== 0x10000) throw new Error('Expected an ICO file.')

  const entries = data.readUInt16LE(4)
  const directoryEnd = 6 + entries * 16
  if (directoryEnd > data.length) throw new Error('Incomplete ICO directory.')

  const sizes = new Set()
  let previousEnd = directoryEnd
  const images = Array.from({ length: entries }, (_, index) => {
    const offset = 6 + index * 16
    const size = data[offset] || 256
    const height = data[offset + 1] || 256
    const start = data.readUInt32LE(offset + 12)
    const end = start + data.readUInt32LE(offset + 8)
    return { size, height, start, end }
  }).sort((left, right) => left.start - right.start)
  for (const { size, height, start, end } of images) {
    if (size !== height || start < previousEnd || end <= start || end > data.length) {
      throw new Error('Invalid ICO image entry.')
    }
    await readPng(data.subarray(start, end), square(size))
    sizes.add(size)
    previousEnd = end
  }
  if ([16, 32, 48, 64].some((size) => !sizes.has(size))) {
    throw new Error('ICO must include 16, 32, 48 and 64 pixel images.')
  }
}

export async function runAssetCheck(args = [], root = repoRoot, report = console.log) {
  if (args.length > 1) throw new Error('Use check:assets [App-directory].')
  const apps = assetAppDirectories(root)
  const selected = args.length ? [resolve(root, args[0])] : apps
  if (selected.some((app) => !apps.includes(app))) {
    throw new Error('Choose a Nuxt App directory from this workspace.')
  }
  if (!selected.length) throw new Error('No Nuxt Apps found.')

  let passed = 0
  let hasAlias = false
  for (const app of selected) {
    const directory = join(app, assetDirectory)
    const images = { ...pngSizes, 'favicon.ico': undefined }
    let light
    for (const [name, validSize] of Object.entries(images)) {
      const path = join(directory, name)
      try {
        if (!existsSync(path)) throw new Error('Missing file.')
        if (validSize) {
          const size = await readPng(path, validSize)
          if (name === 'wordmark-light.png') light = size
          if (name === 'wordmark-dark.png' && light &&
              (size.width !== light.width || size.height !== light.height)) {
            throw new Error('Light and dark wordmarks must use the same canvas.')
          }
        } else {
          await checkFavicon(path)
        }
        passed++
      } catch (error) {
        report(`${relative(root, path)}: ${error.message}`)
      }
    }
    const alias = join(app, 'public/favicon.ico')
    if (existsSync(alias)) {
      report(`${relative(root, alias)}: Use public/img/app/favicon.ico.`)
      hasAlias = true
    }
  }
  const total = selected.length * (Object.keys(pngSizes).length + 1)
  report(`App assets: ${passed}/${total} checks passed across ${selected.length} Apps.`)
  return passed === total && !hasAlias ? 0 : 1
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runAssetCheck(process.argv.slice(2))
    .then((code) => {
      process.exitCode = code
    })
    .catch((error) => {
      console.error(error.message)
      process.exitCode = 1
    })
}
