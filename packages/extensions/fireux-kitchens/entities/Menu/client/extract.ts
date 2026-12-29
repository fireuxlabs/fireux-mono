// packages/extensions/fireux-kitchens/entities/Menu/client/extract.ts
import { MenuReadError, type ImportRow, type ImportSection } from '../shared/import'

export type TextLine = { text: string; size: number; uncertain?: boolean }
export type TextRun = TextLine & { x: number; y: number }

// Keep the reading order of the page stream, joining separate title, price and option runs.
export function pdfLines(runs: TextRun[], width: number) {
  const lines: TextLine[] = []
  let first: TextRun | undefined
  let priceColumn = 0
  for (const run of runs) {
    // A jump back to an earlier price column makes stream order unreliable.
    if (/^\d+(?:[.,]\d{1,2})?$/.test(run.text)) {
      if (run.x < priceColumn - width * .22) {
        throw new MenuReadError('The PDF mixes columns. Try a photo of each column in reading order.')
      }
      priceColumn = run.x
    }
    const last = lines.at(-1)
    if (first && last && Math.abs(run.y - first.y) < 2 && run.x >= first.x && run.x - first.x < width * .85) {
      last.text += ' ' + run.text
    } else {
      first = run
      lines.push({ text: run.text, size: run.size })
    }
  }
  return lines
}

// OCR can interleave two columns or separate right-aligned prices from the dish.
// Rejoin words on a baseline, reading columns separately when both carry prices.
export function scanLines(tsv: string, width: number): TextLine[] {
  const words = tsv.split('\n').flatMap(line => {
    const fields = line.split('\t')
    const text = fields[11]?.trim()
    if (fields[0] !== '5' || !text) return []
    const h = Number(fields[9])
    return [{ text, x: Number(fields[6]), y: Number(fields[7]) + h / 2, h, confidence: Number(fields[10]) }]
  })
  const middle = width / 2
  const priceColumn = (end: number) => words.filter(w =>
    w.x > end - width * .12 && w.x < end && /^\d+[.,]\d{2}$/.test(w.text)).length >= 3
  const columns = priceColumn(middle) && priceColumn(width) &&
    words.filter(w => w.x > middle && w.x < width * .56 && /^\p{L}/u.test(w.text)).length >= 4
  // Read any masthead across the whole page before the two price columns.
  const top = Math.min(...words.filter(w => w.x < width * .65 && sectionTitle(w.text)).map(w => w.y - w.h))
  const body = Number.isFinite(top) ? top : 0
  const regions = columns ? [
    words.filter(w => w.y < body),
    words.filter(w => w.y >= body && w.x < middle),
    words.filter(w => w.y >= body && w.x >= middle),
  ] : [words]
  const lines: TextLine[] = []
  for (const column of regions) {
    const groups: typeof words[] = []
    for (const word of column.sort((a, b) => a.y - b.y)) {
      const previous = groups.at(-1)
      if (previous && word.y - previous[0]!.y < Math.max(word.h, previous[0]!.h) * .58) previous.push(word)
      else groups.push([word])
    }
    for (const group of groups) {
      const text = group.sort((a, b) => a.x - b.x).map(w => w.text).join(' ')
      lines.push({ text, size: 0, uncertain: group.some(w => w.confidence < 80) })
    }
  }
  return lines
}

const drinks = /^(?:(?:soft|red|white|sparkling|house|hot|cold) )?(?:drinks?|wines?|coffee|beers?|cocktails?|beverages?|juices?|bebidas|vinos|cervezas|getränke|softgetränke|kaffee(?: & tee)?|biere?|wein[e]?|boissons|vins|bières|bevande)$/iu
const goods = /^(?:merchandise|merch|souvenirs?|gifts?|boutique)$/iu
const food = /^(?:(?:cold|hot|sharing|main|small|house|seasonal) )?(?:soups?|salads?|sides?|plates?|tapas|mains?|dishes|starters?|desserts?|snacks?|appeti[sz]ers|postres|entrantes|speisen|vorspeisen|hauptgerichte|entrées|plats|food)$/iu
const sectionTitle = (s: string) => drinks.test(s) || goods.test(s) || food.test(s)
const money = /^(.+?)\s+(\+?)\s*(\d{1,5}(?:[.,](?:\d{1,2}|[-–—]))?)$/u
const symbols: Record<string, string> = { '€': 'EUR', '£': 'GBP', '₹': 'INR' }
const codes = new Set(Intl.supportedValuesOf('currency'))

function readLine(text: string, currencies: Set<string>) {
  let marked = false
  const content = text.normalize('NFC').replace(/[\u0000-\u001f]/g, ' ')
    .replace(/\s[-–—]\s+(?=\p{Sc}\s*\d)/gu, ' ')
    .replace(/\p{Sc}|(?<!\p{L})[A-Z]{3}(?!\p{L})/gu, (token, offset) => {
      const code = symbols[token] ?? token
      if (token.length === 3) {
        if (!codes.has(code)) return token
        // An ISO code can also be a word in an Item name.
        if (text.trim() !== token && !/\d\s*$/.test(text.slice(0, offset)) &&
          !/^\s*\+?\s*\d/.test(text.slice(offset + 3)) && !/\b(?:prices?|preise|in)\s*$/i.test(text.slice(0, offset))) return token
      }
      currencies.add(code)
      marked = true
      return ' '
    }).replace(/\s+/g, ' ').trim()
  return { text: content, marked }
}

function charge(text: string) {
  const match = text.match(money)
  if (!match) return
  const [, name, plus, value] = match
  if (/^(?:19|20)\d{2}$/.test(value!) && /\b(?:season|saison|menu|summer|winter|spring|autumn)\b/i.test(name!)) return
  if (!/\p{L}/u.test(name!) || /[.,]\d{2}\b|\d\s*[/|+]\s*\d|\d\s*$/.test(name!)) {
    throw new MenuReadError('Check the prices on “' + text.slice(0, 60) + '”. Try a clearer page or enter this Menu manually.')
  }
  return { name: name!, extra: !!plus, price: value!.replace(',', '.').replace(/\.[-–—]$/, '') }
}

export function parseMenu(source: TextLine[]) {
  const currencies = new Set<string>()
  const lines = source.map(line => {
    const { text, marked } = readLine(line.text, currencies)
    if (/\p{Sc}\s*\d/u.test(line.text) && !money.test(text) && !/^\d+[.,]\d+$/.test(text)) {
      throw new MenuReadError('Could not assign the amount on “' + line.text.slice(0, 60) + '”. Check the page or enter it manually.')
    }
    return { ...line, text, marked }
  }).filter(line => line.text)
  if (currencies.has('$') && [...currencies].some(code => /^(USD|CAD|AUD|NZD|SGD|HKD|MXN)$/.test(code))) currencies.delete('$')
  if (currencies.has('¥') && (currencies.has('JPY') || currencies.has('CNY'))) currencies.delete('¥')
  if (currencies.size > 1) throw new MenuReadError('The reader found more than one currency. Import one currency at a time.')
  const [currency] = currencies
  if (currency && !codes.has(currency)) throw new MenuReadError('The currency symbol is ambiguous. Check the printed currency code before importing.')

  const sections: ImportSection[] = []
  const sizes = lines.filter(l => !sectionTitle(l.text)).map(l => l.size).sort((a, b) => a - b)
  const median = sizes[Math.floor((sizes.length - 1) / 2)] || 0
  const firstCharge = lines.findIndex(l => money.test(l.text) || /\d[.,]\d{2}/.test(l.text))
  if (firstCharge < 0) throw new MenuReadError('No prices could be read. Try a clearer photo or a text PDF.')
  const header = lines.slice(0, firstCharge)
  const title = header.findLast(l => /\b(menu|tapas|lunch|dinner|breakfast|supper)\b/i.test(l.text) && !sectionTitle(l.text))
  const heading = header.findIndex(l => sectionTitle(l.text))
  const alternatives = /\d\s*[/|]\s*\D.*\d$/.test(lines[firstCharge]!.text)
  const start = heading >= 0 ? heading : title ? header.indexOf(title) + 1 : Math.max(0, firstCharge - Number(alternatives))
  const name = (title ?? (start > 0 ? header[start - 1] : undefined))?.text ?? ''
  const subtitle = title && heading === header.indexOf(title) + 2 ? header[heading - 1]?.text : undefined
  const description = subtitle && !/\d|^(?:prices?|all prices|alle preise|preise)\b/i.test(subtitle) ? subtitle : ''
  let section: ImportSection | undefined
  let row: ImportRow | undefined
  let rowSize = 0
  const checks = lines.filter(line => line.uncertain).map(line => `Unclear print: “${line.text}”`)
  function add(name: string, size: number, price = '') {
    rowSize = size
    if (!section) sections.push(section = { name: 'Menu', rows: [] })
    const category = goods.test(section.name) ? 'merchandise'
      : drinks.test(section.name) || drinks.test(name) ? 'drink' : 'food'
    if (!sectionTitle(section.name) || (category === 'drink' && food.test(section.name))) {
      checks.push(`“${name}” in “${section.name}” will be classified as ${category}.`)
    }
    row = { name, description: '', price, category, options: [], extras: [] }
    section.rows.push(row)
    return row
  }
  for (const [i, line] of lines.entries()) {
    if (i < start) continue
    const { text, size } = line
    if (title && text === title.text && size === title.size && size > median * 1.32) continue
    if (/^(all prices|prices in|please (?:let|tell|ask)|page \d|alle preise)/i.test(text)) continue
    if (/(?:^|\s)[−-]\s*\d|\d[.,]\d{3,}\b/.test(text)) {
      throw new MenuReadError('Check the amount on “' + text.slice(0, 60) + '”. Prices need at most two decimal places.')
    }
    const parts = text.split(/(?<=\d)\s*[/|]\s*/)
    const charges = parts.map(charge)
    const single = charges[0]
    const next = lines[i + 1]?.text ?? ''
    const beforeOptions = /\d\s*[/|]\s*\D.*\d$/.test(next)
    if (parts.length > 1 && charges.every(Boolean)) {
      if (!row || (row.price && charges.some(c => !c?.extra))) {
        throw new MenuReadError('Check “' + text.slice(0, 60) + '”. A dish needs either one price or named alternatives.')
      }
      for (const entry of charges) {
        const list = entry!.extra ? row.extras : row.options
        list.push({ name: entry!.name, price: entry!.price })
      }
    } else if (single && parts.length === 1) {
      if (single.extra || /^add\s/i.test(single.name)) {
        if (!row) throw new MenuReadError('Check which dish includes “' + single.name + '”.')
        const label = single.name.replace(/^add\s+/i, '')
        const extras = /\s+each$/i.test(label) ? label.replace(/\s+each$/i, '').split('|') : [label]
        for (const extra of extras) row.extras.push({ name: extra.trim(), price: single.price })
      } else {
        // A serving size, vintage or table number is not enough evidence of a price.
        if (!line.marked && (/(?:\b(?:serves?|table)|ø)$/iu.test(single.name) ||
          /^(?:19|20)\d\d$/.test(single.price) ||
          (/\b(?:bottle|can|glass|beer|wine)\b$/i.test(single.name) && /^(?:0\.\d{1,2}|\d{3,})$/.test(single.price)))) {
          throw new MenuReadError('Is “' + text.slice(0, 60) + '” a price? Use a copy with the currency beside the price or enter it manually.')
        }
        const [name, ...detail] = single.name.split(/\s*\|\s*/)
        const dish = add(name!, size, single.price)
        if (detail.length) {
          dish.description = detail.join(' | ')
          checks.push(`“${dish.name}” has the description “${dish.description}”.`)
        }
      }
    } else if (charges.some(Boolean) || /\d[.,:]\d{2}|^\d+$|\+\s*\d/.test(text)) {
      throw new MenuReadError('Could not assign the amount on “' + text.slice(0, 60) + '”. Check the page or enter it manually.')
    } else if (sectionTitle(text) || (median && size > median * 1.32)) {
      section = { name: text, rows: [] }
      sections.push(section)
      row = undefined
    } else if (!row || (median && size > median * 1.08) || (beforeOptions && row.price) ||
      /^\p{Lu}[\p{L}’'-]*$/u.test(text)) {
      add(text, size)
    } else {
      if (size >= rowSize && /^\p{Lu}/u.test(text) && !/[,.;]|\s(?:and|with|und|et|y)\s/i.test(text)) {
        checks.push(`“${text}” continues the description of “${row.name}”.`)
      }
      row.description = (row.description + ' ' + text).trim()
    }
  }
  const rows = sections.flatMap(s => s.rows)
  if (!rows.some(r => r.price || r.options.length)) throw new MenuReadError('No prices could be read. Try a clearer photo or a text PDF.')
  if (rows.some(r => r.description.length > 500 || r.name.length > 80)) {
    throw new MenuReadError('An Item is too long. Check for merged dishes or columns before importing.')
  }
  for (const row of rows) {
    if (!row.price && !row.options.length) checks.push(`“${row.name}” will have no price.`)
  }
  for (const section of sections) {
    if (!section.rows.length) checks.push(`“${section.name}” appears empty and will be skipped.`)
  }
  return { name, description, sections: sections.filter(s => s.rows.length), currency, checks }
}
