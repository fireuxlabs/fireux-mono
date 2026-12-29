// packages/extensions/fireux-go-qr/src/runtime/utils/url-qr.ts
import { generateQR } from 'modqr'

export function urlQr(target: string) {
  const { svg } = generateQR(target, {
    renderer: 'svg',
    size: 1024,
    margin: 4,
    errorCorrection: 'H',
    style: 'liquid',
    finderStyle: 'extra-rounded',
    foreground: '#17132f',
    finderColor: '#5b3df5',
    background: '#ffffff',
  })
  if (!svg) throw new Error('QR SVG could not be created.')
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}
