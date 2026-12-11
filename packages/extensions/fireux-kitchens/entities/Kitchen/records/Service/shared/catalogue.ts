// packages/extensions/fireux-kitchens/entities/Kitchen/records/Service/shared/catalogue.ts
const capabilities = [
  { id: 'menu_hosting', name: 'Menu Hosting', icon: 'panels-top-left', description: 'Share a hosted Menu link', interactions: [] },
  { id: 'website_menus', name: 'Website Menus', icon: 'monitor', description: 'Show Menus on your website', interactions: [] },
  { id: 'collection', name: 'Collection', icon: 'shopping-bag', description: 'Take orders for pickup', interactions: ['collection'] },
  { id: 'delivery', name: 'Delivery', icon: 'truck', description: 'Take orders for delivery', interactions: ['delivery'] },
  { id: 'table_ordering', name: 'Table Ordering', icon: 'utensils', description: 'Support ordering at a table', interactions: ['dine_in'] },
  { id: 'kiosk_ordering', name: 'Kiosk Ordering', icon: 'tablet', description: 'Take orders on a venue device', interactions: ['eat_in', 'takeaway'] },
  { id: 'pre_order', name: 'Pre-order', icon: 'calendar-clock', description: 'Take orders in advance', interactions: ['pre_order'] },
  { id: 'room_service', name: 'Room Service', icon: 'concierge-bell', description: 'Serve guests in their room', interactions: ['room_service'] },
] satisfies Array<{ id: string; name: string; icon: string; description: string; interactions: string[] }>

type SavedService = {
  id: string
  kind?: string
  enabled: boolean
  menuIds: string[]
  interactions: { type: string; enabled: boolean }[]
}

export type ServiceCollection = {
  kitchenName: string
  rows: SavedService[]
  linkedMenus: { id: string; name: string }[]
}

export function serviceCatalogue(collection?: ServiceCollection) {
  return capabilities.map((capability) => {
    const relevant = (interaction: SavedService['interactions'][number]) =>
      capability.interactions.includes(interaction.type)
    const saved = (collection?.rows ?? []).filter(service =>
      service.kind === capability.id || service.interactions.some(relevant),
    )
    const enabled = saved.some((service) => {
      if (!service.enabled) return false
      const interactions = service.interactions.filter(relevant)
      return interactions.length ? interactions.some(interaction => interaction.enabled) : true
    })
    const status = saved.length
      ? enabled ? 'Enabled' : 'Disabled'
      : collection ? 'Not configured' : undefined
    const menuIds = new Set(saved.flatMap(service => service.menuIds))
    return {
      id: capability.id,
      name: capability.name,
      icon: `i-lucide-${capability.icon}`,
      description: capability.description,
      status,
      saved,
      menuCount: menuIds.size,
      menuNames: (collection?.linkedMenus ?? []).filter(menu => menuIds.has(menu.id)).map(menu => menu.name),
    }
  })
}

export function serviceInteractionLabel(type: string) {
  const words = type === 'dine_in' ? 'table ordering' : type.replaceAll('_', '-')
  return words.charAt(0).toUpperCase() + words.slice(1)
}
