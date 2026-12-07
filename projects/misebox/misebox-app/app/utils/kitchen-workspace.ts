// projects/misebox/misebox-app/app/utils/kitchen-workspace.ts
import { useKitchenWorkspace } from 'fireux-kitchens/useKitchenWorkspace'

export const kitchenWorkspaceProps = {
  acquire: useKitchenWorkspace,
  selectionKey: 'misebox:kitchen-selection',
  persistent: false,
}
