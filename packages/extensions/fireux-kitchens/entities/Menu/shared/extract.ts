// packages/extensions/fireux-kitchens/entities/Menu/shared/extract.ts
import { blankRow, MenuReadError, type ImportRow, type ImportSection } from './import'

export type TextLine = { text: string; size: number }
export type TextRun = TextLine & { x: number; y: number }

// Keep the reading order of the page stream, joining separate title, price and option runs.
export function pdfLines(runs: TextRun[], width: number) {
  const lines: TextLine[] = []
  let first: TextRun | undefined
  for (const run of runs) {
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
    return [{ text, x: Number(fields[6]), y: Number(fields[7]) + h / 2, h }]
  })
  const middle = width / 2
  const priceColumn = (end: number) => words.filter(w =>
    w.x > end - width * .12 && w.x < end && /^\d+[.,]\d{2}$/.test(w.text)).length >= 3
  const columns = priceColumn(middle) && priceColumn(width) &&
    words.filter(w => w.x > middle && w.x < width * .56 && /^\p{L}/u.test(w.text)).length >= 4
  // Read any masthead across the whole page before the two price columns.
  const top = Math.min(...words.filter(w => w.x < width * .65 && sectionTitle.test(w.text)).map(w => w.y - w.h))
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
      lines.push({ text, size: 0 })
    }
  }
  return lines
}

const sectionTitle = /^(?:(?:cold|hot|sharing|main|small|soft|red|white|sparkling|house|seasonal) )?(?:drinks?|wines?|coffee|beers?|soups?|salads?|sides?|plates?|tapas|mains?|dishes|starters?|desserts?|cocktails?|snacks?|appeti[sz]ers|bebidas|vinos|cervezas|postres|entrantes)$/i
const money = /^(.+?)\s+(?:(?:CHF|EUR|USD|GBP|€|£|\$)\s*)?(\+?)\s*(\d{1,5}(?:[.,]\d{1,2})?)\s*(?:CHF|EUR|USD|GBP|€|£|\$)?$/i
const cleanPrice = (s: string) => s.replace(',', '.')

export function parseMenu(lines: TextLine[]) {
  const sections: ImportSection[] = []
  const sizes = lines.map(l => l.size).sort((a, b) => a - b)
  const median = sizes[Math.floor(sizes.length / 2)] || 0
  const heading = (line: TextLine) => sectionTitle.test(line.text) || (median > 0 && line.size > median * 1.32)
  const start = lines.findIndex(l => sectionTitle.test(l.text) || money.test(l.text))
  const header = lines.slice(0, Math.max(start, 0))
  const title = header.findLast(l => /\b(menu|tapas|lunch|dinner|breakfast|supper)\b/i.test(l.text)) ?? header.at(-1)
  let section: ImportSection | undefined
  let row: ImportRow | undefined
  let pending: string[] = []
  function add(name: string) {
    if (!section) sections.push(section = { name: 'Menu', rows: [] })
    row = blankRow(section.name, name.trim())
    section.rows.push(row)
    return row
  }
  function descriptions() {
    if (row && pending.length) row.description = pending.join(' ')
    pending = []
  }
  for (const line of lines.slice(Math.max(start, 0))) {
    const text = line.text.replace(/\s+/g, ' ').trim()
    if (!text || /^(all prices|prices in|please (?:let|tell|ask)|page \d)/i.test(text)) continue
    const parts = text.split(/\s+[/|]\s+/).map(part => part.match(money))
    const match = parts[0]
    if (match && parts.length > 1 && parts.every(Boolean)) {
      if (row && !row.price && !row.options.length) descriptions()
      else if (pending.length) {
        const first = pending.shift()!
        if (row && !row.description && pending.length >= 2) row.description = first
        else pending.unshift(first)
        const name = pending.shift() ?? first
        add(name).description = pending.join(' ')
        pending = []
      }
      if (!row) continue
      for (const part of parts) {
        const list = part![2] ? row.extras : row.options
        list.push({ name: part![1]!, price: cleanPrice(part![3]!) })
      }
    } else if (match && match[2] && row) {
      descriptions()
      row.extras.push({ name: match[1]!, price: cleanPrice(match[3]!) })
    } else if (match) {
      descriptions()
      add(match[1]!).price = cleanPrice(match[3]!)
    } else if (heading(line)) {
      descriptions()
      section = { name: text, rows: [] }
      sections.push(section)
      row = undefined
    } else if (median && line.size > median * 1.08) {
      descriptions()
      add(text)
    } else pending.push(text)
  }
  descriptions()
  const currencies = new Set(lines.map(l => l.text).join(' ').toUpperCase().match(/\b(CHF|USD|EUR|GBP)\b/g))
  if (currencies.size > 1) throw new MenuReadError('The reader found more than one currency.')
  const [currency] = currencies
  return { name: title?.text ?? '', sections: sections.filter(s => s.rows.length), currency }
}
