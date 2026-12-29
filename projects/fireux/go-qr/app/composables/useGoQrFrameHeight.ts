// projects/fireux/go-qr/app/composables/useGoQrFrameHeight.ts
import { onMounted, onBeforeUnmount } from 'vue'

export function useGoQrFrameHeight(tool: 'url' | 'text' | 'doc') {
  let observer: ResizeObserver | undefined
  onMounted(() => {
    if (window.parent === window || !document.referrer) return
    const parent = new URL(document.referrer)
    if (!['http:', 'https:'].includes(parent.protocol)) return
    observer = new ResizeObserver(() => {
      window.parent.postMessage({
        source: 'go-qr',
        type: 'tool-height',
        tool,
        height: Math.ceil(document.body.getBoundingClientRect().height),
      }, parent.origin)
    })
    observer.observe(document.body)
  })
  onBeforeUnmount(() => observer?.disconnect())
}
