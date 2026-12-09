// tools/ide/digital-menu-kitchen.test.mjs
import assert from 'node:assert/strict'
import test from 'node:test'
import { isFirestoreDocumentId } from '../../packages/core/fireux-core/server/utils/firestore-document-id.ts'
import kitchenDetail from '../../packages/extensions/fireux-kitchens/server/api/kitchen/[id]/detail.get.ts'
import managedMenu from '../../packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/[menuId].get.ts'
import kitchens from '../../packages/extensions/fireux-kitchens/server/api/kitchen/collection.get.ts'
import creation from '../../packages/extensions/fireux-kitchens/server/api/kitchen/creation.get.ts'
import publicMenu from '../../packages/extensions/fireux-kitchens/server/api/public-menu/[id]/[menuId].get.ts'
import { createKitchen } from '../../packages/extensions/fireux-kitchens/entities/Kitchen/server/create.ts'
import { requireOwnedKitchen } from '../../packages/extensions/fireux-kitchens/entities/Kitchen/server/require-read.ts'
import { requireKitchenReview } from '../../packages/extensions/fireux-kitchens/entities/Kitchen/server/review.ts'
import { createItem } from '../../packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/server/create.ts'
import { changeManagedMenu, createMenuDraft } from '../../packages/extensions/fireux-kitchens/entities/Menu/server/manage.ts'

// Nitro's runtime auto-imports are supplied by each test event. The SDK is in-memory.
Object.assign(globalThis, {
  isFirestoreDocumentId,
  useRuntimeConfig: event => event.config,
  useFirestoreServer: event => event.db,
  requireFirebaseUser: async event => event.actor,
})

function firestore(documents) {
  const snapshot = path => ({
    id: path.split('/').at(-1),
    exists: Object.hasOwn(documents, path),
    data: () => documents[path],
    get: key => documents[path]?.[key],
  })
  const db = {
    getAll: async (...references) => references.map(reference => snapshot(reference.path)),
    runTransaction: async run => run({
      get: async reference => snapshot(reference.path),
      create: (reference, fields) => { documents[reference.path] = fields },
      update: (reference, fields) => Object.assign(documents[reference.path], fields),
    }),
    collection(path) {
      return {
        doc(id = 'new-kitchen') {
          const reference = `${path}/${id}`
          return {
            path: reference,
            firestore: db,
            id,
            get: async () => snapshot(reference),
            collection: branch => db.collection(`${reference}/${branch}`),
          }
        },
        where(field, operator, value) {
          assert.equal(operator, '==')
          return {
            get: async () => ({
              docs: Object.keys(documents)
                .filter(key => key.startsWith(`${path}/`) && !key.slice(path.length + 1).includes('/'))
                .map(snapshot)
                .filter(document => document.get(field) === value),
            }),
          }
        },
      }
    },
  }
  return db
}

function event(db, overrides = {}) {
  return {
    db,
    actor: { uid: 'owner', signInProvider: 'google.com' },
    config: {
      firebase: { projectId: 'misebox-78f9c', databaseId: 'misebox' },
      public: { fireux: { appId: 'misebox-app' } },
      kitchen: { scope: 'owned', id: '' },
    },
    context: { params: { id: 'new-kitchen', menuId: 'lunch' } },
    node: { res: { setHeader() {} } },
    ...overrides,
  }
}

test('a newly created Kitchen reads back for its owner without a legacy grant', async () => {
  const documents = { 'users/owner': { handle: 'owner' } }
  const db = firestore(documents)
  const active = event(db)
  const created = await createKitchen(db, 'owner', { name: '  New Kitchen  ' })
  assert.deepEqual(created, { id: 'new-kitchen', name: 'New Kitchen', description: '' })
  assert.equal(documents['kitchens/new-kitchen'].owner_id, 'owner')
  assert.deepEqual(await kitchens(active), [created])
  assert.deepEqual(await kitchenDetail(active), {
    ...created, editingAvailable: true, menuAvailable: true, publicMenuAvailable: true,
    servicesAvailable: true, ordersAvailable: true,
  })
  assert.deepEqual(await creation(active), { creationAvailable: true })

  active.actor = { uid: 'someone-else', signInProvider: 'google.com' }
  assert.deepEqual(await kitchens(active), [])
  await assert.rejects(kitchenDetail(active), { statusCode: 404 })
  await assert.rejects(requireOwnedKitchen(active), { statusCode: 404 })
  await assert.rejects(createKitchen(db, 'someone-else', { name: 'Other' }), { statusCode: 403 })
  active.actor = { uid: 'owner', signInProvider: 'anonymous' }
  assert.deepEqual(await creation(active), { creationAvailable: false })
  await assert.rejects(kitchenDetail(active), { statusCode: 403 })
})

test('legacy grant and designated Kitchen scopes retain their restrictions', async () => {
  const created = { seconds: 1, nanoseconds: 0 }
  const documents = {
    'kitchens/new-kitchen': { owner_id: 'owner', name: 'No legacy grant' },
    'kitchens/old-kitchen': { name: 'Legacy Kitchen' },
    'apps/misebox-app/users/owner': { role: 'user', created: { at: created } },
    'kitchen_access/owner': { apps: { 'misebox-app': { ids: ['old-kitchen'], membership_created_at: created } } },
  }
  const db = firestore(documents)
  const active = event(db)
  assert.deepEqual((await kitchens(active)).map(kitchen => kitchen.id), ['new-kitchen', 'old-kitchen'])
  assert.equal((await kitchenDetail(active)).name, 'No legacy grant')
  active.context.params.id = 'old-kitchen'
  assert.deepEqual(await kitchenDetail(active), {
    id: 'old-kitchen',
    name: 'Legacy Kitchen',
    description: '',
    editingAvailable: false,
    menuAvailable: false,
    publicMenuAvailable: false,
    servicesAvailable: true,
    ordersAvailable: false,
  })
  assert.equal((await requireKitchenReview(active)).id, 'old-kitchen')
  await assert.rejects(requireOwnedKitchen(active), { statusCode: 404 })
  documents['apps/misebox-app/users/owner'].created.at = { seconds: 2, nanoseconds: 0 }
  await assert.rejects(kitchenDetail(active), { statusCode: 404 })

  const designated = event(db)
  designated.config.public.fireux.appId = 'baeren-ringgenberg'
  designated.config.kitchen = { scope: 'designated', id: 'old-kitchen' }
  await assert.rejects(kitchenDetail(designated), { statusCode: 404 })
  await assert.rejects(requireKitchenReview(designated), { statusCode: 503 })
})

test('encoded nested paths cannot select a Kitchen or Menu document', async () => {
  const db = firestore({ 'kitchens/new-kitchen': { owner_id: 'owner', name: 'New Kitchen' } })
  const active = event(db)
  active.context.params.menuId = 'lunch%2Fother%2Fmenu'
  await assert.rejects(managedMenu(active), { statusCode: 400 })
  await assert.rejects(publicMenu(active), { statusCode: 400 })
  active.context.params.id = 'new-kitchen%2Fother%2Fkitchen'
  await assert.rejects(kitchenDetail(active), { statusCode: 400 })
})

test('an operator can assemble, price and publish a Menu that a guest can read', async () => {
  const db = firestore({ 'kitchens/new-kitchen': { owner_id: 'owner', name: 'New Kitchen', currency: 'CHF' } })
  const active = event(db)
  const { reference, uid } = await requireOwnedKitchen(active)
  const item = await createItem(reference, uid, { name: 'Soup' })
  const { id } = await createMenuDraft(reference, uid, { name: 'Lunch' })
  active.context.params.menuId = id
  await changeManagedMenu(reference, uid, id, { action: 'add', itemId: item.id })
  await changeManagedMenu(reference, uid, id, { action: 'price', itemId: item.id, price: 12 })
  await assert.rejects(publicMenu(active), { statusCode: 404 })
  await changeManagedMenu(reference, uid, id, { action: 'publish' })
  const guest = { ...active, actor: undefined }
  assert.equal((await publicMenu(guest)).items[0].price, 12)
  await changeManagedMenu(reference, uid, id, { action: 'price', itemId: item.id, price: 14 })
  assert.equal((await publicMenu(guest)).items[0].price, 14)
  await changeManagedMenu(reference, uid, id, { action: 'unpublish' })
  await assert.rejects(publicMenu(guest), { statusCode: 404 })
})
