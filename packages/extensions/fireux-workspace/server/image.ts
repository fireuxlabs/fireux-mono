// packages/extensions/fireux-workspace/server/image.ts
import { createError } from 'h3'

export async function decodePng(input: Buffer, maxWidth: number, maxHeight: number) {
  if (input.length < 45 || input.subarray(0, 16).toString('hex') !== '89504e470d0a1a0a0000000d49484452' ||
    input.subarray(-12).toString('hex') !== '0000000049454e44ae426082') throw createError({ statusCode: 400 })
  const width = input.readUInt32BE(16)
  const height = input.readUInt32BE(20)
  if (!width || !height || width > maxWidth || height > maxHeight) throw createError({ statusCode: 400 })

  // Decode only bounded PNGs and keep the pixels, never embedded files or metadata.
  const { createCanvas, loadImage } = await import('@napi-rs/canvas')
  const image = await loadImage(input).catch(() => { throw createError({ statusCode: 400 }) })
  if (image.width !== width || image.height !== height) throw createError({ statusCode: 400 })
  const canvas = createCanvas(width, height)
  canvas.getContext('2d').drawImage(image, 0, 0)
  return { canvas, createCanvas }
}
