// packages/extensions/fireux-kitchens/entities/Menu/client/document.ts
import { parseMenu, pdfLines, scanLines, type TextLine } from './extract'
import { MenuReadError } from '../shared/import'
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import workerPath from 'tesseract.js/dist/worker.min.js?url'
import corePath from 'tesseract.js-core/tesseract-core-lstm.wasm.js?url'

async function digest(bytes: ArrayBuffer) {
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)),
    b => b.toString(16).padStart(2, '0')).join('')
}

export async function readMenuFiles(files: File[], currency: string, signal: AbortSignal) {
  if (!files.length || files.length > 8) throw new MenuReadError('Choose up to eight Menu pages.')
  if (files.some(file => !file.size || file.size > 12 * 1024 * 1024)) throw new MenuReadError('Each file must be non-empty and up to 12 MB.')
  const lines: TextLine[] = []
  const hashes: string[] = []
  const canvas = document.createElement('canvas')
  let pages = 0
  let worker: import('tesseract.js').Worker | undefined

  async function recognise(number: number) {
    if (!worker) {
      const { createWorker, PSM } = await import('tesseract.js')
      signal.throwIfAborted()
      worker = await createWorker('eng', 1, {
        workerPath, corePath, langPath: '/menu-reader', workerBlobURL: false, cacheMethod: 'none',
      })
      signal.throwIfAborted()
      await worker.setParameters({ tessedit_pageseg_mode: PSM.AUTO })
    }
    signal.throwIfAborted()
    const { data } = await worker.recognize(canvas, {}, { tsv: true })
    const page = scanLines(data.tsv ?? '', canvas.width)
    if (!page.length) throw new MenuReadError(`Page ${number} was unreadable. Retry with a clearer page or remove blank pages.`)
    lines.push(...page)
  }

  async function readPDF(bytes: ArrayBuffer) {
    const { getDocument, GlobalWorkerOptions } = await import('pdfjs-dist')
    GlobalWorkerOptions.workerSrc = pdfWorker
    signal.throwIfAborted()
    const task = getDocument({ data: bytes, isEvalSupported: false, maxImageSize: 24000000 })
    const stop = () => { void task.destroy() }
    signal.addEventListener('abort', stop, { once: true })
    try {
      const pdf = await task.promise
      pages += pdf.numPages
      if (pages > 8) throw new MenuReadError('Choose up to eight Menu pages.')
      for (let i = 1; i <= pdf.numPages; i++) {
        signal.throwIfAborted()
        const page = await pdf.getPage(i)
        const { items } = await page.getTextContent()
        const runs = items.flatMap(item => 'str' in item && item.str.trim()
          ? [{ text: item.str.trim(), size: item.height, x: item.transform[4], y: item.transform[5] }] : [])
        const { width, height } = page.getViewport({ scale: 1 })
        if (runs.some(run => /\d/.test(run.text)) && runs.some(run => /\p{L}/u.test(run.text))) lines.push(...pdfLines(runs, width))
        else {
          const viewport = page.getViewport({ scale: 3000 / Math.max(width, height) })
          canvas.width = viewport.width
          canvas.height = viewport.height
          await page.render({ canvas, viewport }).promise
          await recognise(pages - pdf.numPages + i)
        }
        page.cleanup()
      }
    } finally {
      signal.removeEventListener('abort', stop)
      if (!signal.aborted) await task.destroy()
    }
  }

  function stop() {
    void worker?.terminate()
    worker = undefined
  }
  signal.addEventListener('abort', stop, { once: true })
  try {
    for (const file of files) {
      signal.throwIfAborted()
      const bytes = await file.arrayBuffer()
      const hash = await digest(bytes)
      if (hashes.includes(hash)) continue
      hashes.push(hash)
      signal.throwIfAborted()
      if (new TextDecoder().decode(bytes.slice(0, 5)) === '%PDF-') {
        await readPDF(bytes)
      } else {
        if (++pages > 8) throw new MenuReadError('Choose up to eight Menu pages.')
        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) throw new MenuReadError('Choose PDFs, JPEG, PNG or WebP images.')
        const image = await createImageBitmap(file)
        try {
          const scale = Math.min(1, 3500 / Math.max(image.width, image.height))
          canvas.width = image.width * scale
          canvas.height = image.height * scale
          const context = canvas.getContext('2d')!
          context.fillStyle = 'white'
          context.fillRect(0, 0, canvas.width, canvas.height)
          context.drawImage(image, 0, 0, canvas.width, canvas.height)
        } finally {
          image.close()
        }
        await recognise(pages)
      }
      if (lines.length > 1500 || lines.some(line => line.text.length > 2000)) throw new MenuReadError('Please select a shorter Menu.')
    }
  } catch (error) {
    signal.throwIfAborted()
    if (error instanceof MenuReadError) throw error
    throw new MenuReadError('Could not read the Menu. Try an unlocked PDF or a clearer photo.')
  } finally {
    signal.removeEventListener('abort', stop)
    stop()
    canvas.width = canvas.height = 0
  }
  signal.throwIfAborted()
  const result = parseMenu(lines)
  const { sections, checks } = result
  if (result.currency && result.currency !== currency) {
    throw new MenuReadError(`The Menu uses ${result.currency}. This Kitchen uses ${currency}. Check the file before importing.`)
  }
  if (!result.currency) checks.push(`No currency was detected. Check that the prices are in ${currency} before importing.`)
  const name = result.name || files[0]!.name.replace(/\.[^.]+$/, '')
  if (!result.name) checks.push(`Use the file name “${name}” as the Menu name.`)
  if (sections.length > 40 || sections.flatMap(s => s.rows).length > 150) {
    throw new MenuReadError('Choose up to 40 sections and 150 offerings.')
  }
  // Preserve single-file imports. A multi-file Menu has one ordered fingerprint.
  const source = hashes.length === 1 ? hashes[0]! : await digest(new TextEncoder().encode(hashes.join('')).buffer)
  return { draft: { name, description: result.description, currency, sections, source }, checks }
}
