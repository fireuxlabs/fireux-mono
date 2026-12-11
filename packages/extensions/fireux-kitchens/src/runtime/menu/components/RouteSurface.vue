<template>
  <MenuDetail
    :menu-id="menuTarget.menuId"
    :menu-route-scope="menuRouteScope"
    page-canvas
    propagate-response-status
  />

</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useFireUXConfig } from 'fireux-core/runtime/app/composables/config/FireUXConfig'
import {
  parseMenuRouteTarget,
  rootMenuRouteScope,
  tenantMenuRouteScope,
  type MenuRouteScope,
} from '../utils/navigation/route'

const props = defineProps<{
  menuRouteScope?: MenuRouteScope
  routeMenuId: unknown
}>()

const fireux = useFireUXConfig()
const menuRouteScope = computed(
  () =>
    props.menuRouteScope ??
    (fireux.isTenant ? tenantMenuRouteScope() : rootMenuRouteScope())
)
const menuTarget = computed(() => parseMenuRouteTarget(props.routeMenuId))
</script>
