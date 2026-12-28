// projects/fireux/ignition-menu-demo/app/ignition/brief.ts
import type { IgnitionBrief } from 'fireux-ignite/runtime/models/ignition'

export const name = 'Ignition Menu Demo'
export const brief: IgnitionBrief = {
  id: 'ignition-menu-demo',
  industry: 'Food service — read-only Menu starting App',
  outcome:
    'Let guests browse the existing fictional Kitchen Menu in a normal FireUX App.',
  actors: ['Guest'],
  requirements: [
    {
      id: 'browse-menu',
      need: 'Browse the existing fictional Kitchen Menu.',
      acceptance:
        'The starting App links to existing Menus without creating fictional records or Orders.',
    },
  ],
}
