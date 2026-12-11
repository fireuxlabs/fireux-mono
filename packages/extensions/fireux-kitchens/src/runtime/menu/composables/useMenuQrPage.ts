import { setResponseStatus, useRequestURL, useSeoMeta } from '#imports'
import { computed, ref } from 'vue'
import { useMenu } from './useMenu'
import type { MenuRouteScope } from '../utils/navigation/route'

export type MenuQrPageInput = {
  menuId: string
  menuRouteScope: MenuRouteScope
}
export function useMenuQrPage(props: MenuQrPageInput) {
  const requestUrl = useRequestURL()
  const menuId = computed(() => String(props.menuId || '').trim())
  const menuRouteScope = computed(() => props.menuRouteScope)
  const {
    kitchenSlug,
    indexPath,
    menuPath,
    renderKind,
    document: documentMenu,
    manifest: manifestMenu,
    failure,
    pending,
    ready,
  } = useMenu(menuId, {
    routeScope: menuRouteScope,
  })
  const menuIndexPath = computed(() => indexPath.value || '/menus')
  const menuUrl = computed(() =>
    menuPath.value ? new URL(menuPath.value, requestUrl.origin).toString() : ''
  )

  const menuName = computed(
    () => manifestMenu.value?.content.name || documentMenu.value?.name || 'Menu'
  )
  const kitchenName = computed(
    () =>
      manifestMenu.value?.presentation.kitchenName ||
      documentMenu.value?.kitchenName ||
      ''
  )
  const kitchenLogoImageUrl = computed(() =>
    String(
      manifestMenu.value?.presentation.kitchenLogoImageUrl ||
        (documentMenu.value as Record<string, unknown> | null)
          ?.kitchenLogoImageUrl ||
        (documentMenu.value as Record<string, unknown> | null)
          ?.logo_image_url ||
        ''
    ).trim()
  )
  const qrFailure = failure
  const hasMenu = computed(() => renderKind.value !== 'unavailable')

  const qrError = ref(false)
  function applyResponseStatus() {
    if (import.meta.server && qrFailure.value)
      setResponseStatus(qrFailure.value.statusCode)
  }
  const qrState = computed(() => {
    if (pending.value) return 'loading'
    if (qrFailure.value) return 'unavailable'
    return qrError.value ? 'error' : 'ready'
  })
  const headingId = computed(() => {
    if (pending.value) return 'menu-qr-loading-title'
    return qrFailure.value ? 'menu-qr-failure-title' : 'menu-qr-title'
  })

  useSeoMeta({
    title: computed(() =>
      qrFailure.value ? qrFailure.value.title : `${menuName.value} QR`
    ),
    description: computed(
      () => qrFailure.value?.description || `Printable QR for ${menuName.value}`
    ),
    robots: 'noindex, nofollow',
  })
  return {
    ready,
    applyResponseStatus,
    pending,
    qrFailure,
    qrError,
    qrState,
    headingId,
    hasMenu,
    menuId,
    menuRouteScope,
    renderKind,
    menuPath,
    menuIndexPath,
    menuUrl,
    menuName,
    kitchenName,
    kitchenLogoImageUrl,
    kitchenSlug,
  }
}
