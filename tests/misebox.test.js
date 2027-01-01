// tests/misebox.test.js
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { test } from 'node:test'
import { initializeApp, deleteApp } from 'firebase/app'
import { connectAuthEmulator, getAuth, GoogleAuthProvider, linkWithCredential, signInAnonymously, signInWithCredential, signOut } from 'firebase/auth'
import { initializeApp as adminApp, deleteApp as deleteAdmin } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'

test('Misebox commercial workflow', { timeout: 60000 }, async t => {
  const projectId = 'demo-fireux-misebox'
  const databaseId = 'misebox'
  const { GCLOUD_PROJECT, FIRESTORE_EMULATOR_HOST, FIREBASE_AUTH_EMULATOR_HOST } = process.env
  assert.equal(GCLOUD_PROJECT, projectId)
  assert.equal(FIRESTORE_EMULATOR_HOST, '127.0.0.1:28192')
  assert.equal(FIREBASE_AUTH_EMULATOR_HOST, '127.0.0.1:28191')

  // Never discover credentials through a cloud metadata endpoint during local tests.
  process.env.METADATA_SERVER_DETECTION = 'none'
  const server = spawn(process.execPath, ['projects/misebox/misebox-app/.output/server/index.mjs'], {
    env: {
      GCLOUD_PROJECT, FIRESTORE_EMULATOR_HOST, FIREBASE_AUTH_EMULATOR_HOST,
      METADATA_SERVER_DETECTION: 'none',
      NITRO_HOST: '127.0.0.1', NITRO_PORT: '28193',
      NUXT_FIREBASE_PROJECT_ID: projectId, NUXT_FIREBASE_DATABASE_ID: databaseId,
      NUXT_FIREBASE_READ: JSON.stringify({
        target: `misebox-app/${projectId}/${databaseId}`,
        origins: ['http://127.0.0.1:28193'],
      }),
    },
    stdio: ['ignore', 'pipe', 'inherit'],
  })
  t.after(() => server.kill())
  const [startup] = await once(server.stdout, 'data', { signal: AbortSignal.timeout(10000) })
  assert.match(String(startup), /Listening on http:\/\/127\.0\.0\.1:28193/)

  const admin = adminApp({ projectId })
  const db = getFirestore(admin, databaseId)
  t.after(async () => {
    await db.terminate()
    await deleteAdmin(admin)
  })
  await db.doc('apps/misebox-app').set({ status: 'active', role: 'global', ecosystem_id: 'misebox' })

  const client = initializeApp({ projectId, apiKey: 'demo-key' })
  t.after(() => deleteApp(client))
  const auth = getAuth(client)
  connectAuthEmulator(auth, 'http://' + FIREBASE_AUTH_EMULATOR_HOST, { disableWarnings: true })

  async function api(path, method = 'GET', body, status = 200) {
    const headers = { 'Content-Type': 'application/json' }
    if (auth.currentUser) headers.Authorization = 'Bearer ' + await auth.currentUser.getIdToken()
    const response = await fetch('http://127.0.0.1:28193/api/' + path, {
      method, headers, body: JSON.stringify(body), redirect: 'error',
    })
    const allowed = Array.isArray(status) ? status : [status]
    assert.ok(allowed.includes(response.status), `${method} ${path} returned ${response.status}`)
    if (response.status === 204) return
    if (path === 'workspace') {
      // Nitro replaces Cache-Control on 404 error responses.
      assert.equal(response.headers.get('cache-control'), status === 404 ? 'no-cache' : 'private, no-store')
    }
    return response.json()
  }

  const createKitchen = (status = [201, 204]) => api('kitchen', 'POST', { name: 'My Kitchen' }, status)
  await createKitchen(401)
  await api('workspace', 'GET', undefined, 401)
  const google = sub => GoogleAuthProvider.credential(JSON.stringify({
    sub, email: sub + '@example.test', email_verified: true,
  }))
  const existing = google('existing')
  const registration = google('operator')
  const guestUser = (await signInAnonymously(auth)).user
  const guest = guestUser.uid
  const guestToken = await guestUser.getIdToken()
  await api('kitchen', 'POST', { name: ' ' }, 400)
  assert.equal((await api('workspace')).participating, false)
  await createKitchen(201)
  const guestKitchen = (await api('workspace')).myWorkspaces[0].id
  assert.notEqual(guestKitchen, guest)
  const guestMenus = 'kitchen/' + guestKitchen + '/menus'
  assert.deepEqual(await api(guestMenus), [])
  await api(guestMenus, 'POST', undefined, 400)
  assert.deepEqual(await api(guestMenus), [])
  const first = await api(guestMenus, 'POST', { name: 'Food' }, 201)
  const guestMenu = guestMenus + '/' + first.id
  await api(guestMenu, 'DELETE', undefined, 403)
  await api(guestMenu, 'PATCH', { action: 'publish' }, 400)
  await api(guestMenu + '/actions', 'POST', { action: 'edit', name: 'Wrong route' }, 400)
  await api(guestMenu, 'PATCH', { name: 'Lunch' })
  assert.equal((await api(guestMenu)).name, 'Lunch')
  assert.equal((await api(guestMenus)).length, 1)
  const duplicate = await api(guestMenus, 'POST', { name: ' Lunch ' }, 201)
  assert.notEqual(duplicate.id, first.id)
  assert.equal(duplicate.name, 'Lunch')
  assert.equal(duplicate.description, '')
  await api(guestMenu + '/actions', 'POST', { action: 'publish' }, 403)
  await api('kitchen/' + guestKitchen, 'PATCH', { identity: { visible: true } }, 403)
  await linkWithCredential(guestUser, existing)
  await signOut(auth)
  await api('workspace', 'GET', undefined, 401)

  const { user } = await signInAnonymously(auth)
  const uid = user.uid
  assert.notEqual(uid, guest)
  const membership = db.doc('apps/misebox-app/users/' + uid)
  const member = { appId: 'misebox-app', uid, canCreate: true, participating: true }
  const empty = { ...member, myWorkspaces: [] }
  assert.deepEqual(await api('workspace'), { ...empty, participating: false })
  assert.equal((await membership.get()).exists, false)
  await membership.create({})
  assert.deepEqual(await api('workspace'), empty)
  for (const malformed of [null, {}, [{ type: 'kitchen', id: 'bad/id' }], [{ type: 'kitchen', id: 'k', extra: 1 }]]) {
    await membership.update({ myWorkspaces: malformed })
    await api('workspace', 'GET', undefined, 409)
    await createKitchen(409)
    assert.deepEqual((await membership.get()).get('myWorkspaces'), malformed)
  }
  await membership.update({ myWorkspaces: [], internal: 'private' })
  assert.deepEqual(await api('workspace'), empty)
  await api('kitchen/' + guestKitchen, 'GET', undefined, 404)
  await api(guestMenus, 'POST', undefined, 404)
  await api(guestMenus, 'POST', { name: 'Wrong Kitchen' }, 404)
  await api('kitchen/' + guestKitchen + '/items', 'POST', { name: 'Other', category: 'food' }, 404)

  const results = await Promise.all([createKitchen(), createKitchen()])
  assert.equal(results.filter(Boolean).length, 1)
  const kitchenId = (await api('workspace')).myWorkspaces[0].id
  assert.notEqual(kitchenId, uid)
  const kitchen = 'kitchen/' + kitchenId
  const refs = [{ type: 'kitchen', id: kitchenId }]
  assert.deepEqual((await api('workspace')).myWorkspaces, refs)
  const kitchenRef = db.doc('kitchens/' + kitchenId)
  await membership.update({ myWorkspaces: [{ type: 'project', id: kitchenId }] })
  await api(kitchen, 'GET', undefined, 404)
  await api(kitchen, 'PATCH', { name: 'Denied' }, 404)
  await membership.update({ myWorkspaces: refs })
  const app = db.doc('apps/misebox-app')
  await app.update({ status: 'inactive' })
  await api(kitchen, 'GET', undefined, 404)
  await api(kitchen, 'PATCH', { name: 'Denied' }, 404)
  await api(kitchen + '/items', 'POST', { name: 'Denied', category: 'food' }, 404)
  assert.equal((await kitchenRef.get()).get('name'), 'My Kitchen')
  assert.equal((await kitchenRef.collection('items').get()).empty, true)
  await app.update({ status: 'active' })
  const menus = kitchenRef.collection('menus')
  assert.deepEqual((await kitchenRef.get()).data(), { name: 'My Kitchen', description: '' })
  await membership.update({ myWorkspaces: [...refs, { type: 'kitchen', id: 'invalid/path' }] })
  await api(kitchen, 'GET', undefined, 409)
  await api(kitchen + '/items', 'POST', { name: 'Invalid scope', category: 'food' }, 409)
  await membership.update({ myWorkspaces: [...refs, ...refs] })
  const baseKitchen = { id: kitchenId, name: 'My Kitchen', description: '', identity: { visible: false } }
  await api(kitchen, 'DELETE', undefined, 403)
  const defaultKitchen = { ...baseKitchen, menus: { settings: { translation: false } } }
  assert.deepEqual(await api(kitchen), defaultKitchen)
  assert.deepEqual(await api('kitchen'), [defaultKitchen])
  assert.deepEqual((await kitchenRef.get()).data(), { name: 'My Kitchen', description: '' })
  await kitchenRef.update({ menus: { translation: 'true' } })
  assert.deepEqual(await api(kitchen), defaultKitchen)
  const safeKitchen = { ...baseKitchen, menus: { settings: { translation: true } } }
  const storedMenus = { translation: true, internal: 'private', hello: 'legacy' }
  await kitchenRef.update({
    internal: 'private', 'identity.internal': 'private', 'identity.logoBackgroundColor': '#ffffff',
    menus: storedMenus, items: { internal: 'private' },
  })
  assert.deepEqual(await api(kitchen), safeKitchen)
  await api(kitchen, 'PATCH', { menus: { settings: { translation: false } } })
  assert.deepEqual((await kitchenRef.get()).get('menus'), { ...storedMenus, translation: false })
  await api(kitchen, 'PATCH', { menus: { settings: { translation: true } } })
  await api(kitchen, 'PATCH', { menus: { settings: { translation: 'yes' } } }, 400)
  await membership.update({ myWorkspaces: refs })
  assert.equal((await menus.get()).empty, true)
  for (const patch of [
    {}, { name: ' ' }, { name: 'Denied', menus: {} }, { items: { items: [] } },
    { visible: true }, { currency: 'CHF' }, { translation: false },
    { identity: { visible: 'false' } }, { identity: { currency: 'bad' } }, { identity: { logo: 'private' } },
    { menus: { settings: {} } }, { menus: { settings: { translation: false }, menus: [] } },
    { menus: { settings: { translation: false, internal: 'private' } } },
  ]) {
    await api(kitchen, 'PATCH', patch, 400)
  }
  assert.deepEqual(await api(kitchen), safeKitchen)
  await membership.update({ myWorkspaces: [...refs, { type: 'project', id: 'existing' }] })
  assert.equal(await createKitchen(), undefined)
  assert.deepEqual(await api('workspace'), { ...member, myWorkspaces: [...refs, { type: 'project', id: 'existing' }] })
  assert.equal((await membership.get()).get('internal'), 'private')

  await api(kitchen + '/items', 'POST', { name: 'Invalid', category: 'food', price: 3 }, 400)
  await api(kitchen + '/items', 'POST', { name: 'Missing category' }, 400)
  const [item, second] = await Promise.all([
    api(kitchen + '/items', 'POST', { name: 'Soup', category: 'food' }, 201),
    api(kitchen + '/items', 'POST', { name: 'Mug', category: 'merchandise' }, 201),
  ])
  assert.notEqual(item.id, second.id)
  assert.equal('image' in item, false)
  assert.equal(item.available, true)
  const itemPath = kitchen + '/items/' + item.id
  await api(itemPath, 'DELETE', undefined, 403)
  assert.deepEqual(await api(kitchen + '/menus'), [])
  assert.deepEqual((await api(itemPath)).appearsOn, [])

  const menuList = kitchen + '/menus'
  for (const input of [null, {}, { description: 'Missing' }, { name: ' ' }, { name: 'x'.repeat(81) },
    { name: 'Long', description: 'x'.repeat(501) }, { name: 'Injected', published: true }, { name: 'ID', id: 'food' }]) {
    await api(menuList, 'POST', input, 400)
  }
  assert.equal((await menus.get()).empty, true)
  const firstMenu = await api(menuList, 'POST', { name: ' Friday Evening Tapas ', description: ' Share ' }, 201)
  assert.match(firstMenu.id, /^[a-zA-Z0-9]{20}$/)
  assert.deepEqual(firstMenu, {
    id: firstMenu.id, name: 'Friday Evening Tapas', description: 'Share', items: [], published: false,
    theme: { colours: { background: '#f7f1e6', foreground: '#171717', accent: '#20554e' }, fonts: { heading: 'Sans', body: 'Sans' } },
  })
  await api(menuList, 'POST', undefined, 400)
  assert.deepEqual(await api(menuList + '/' + firstMenu.id), { ...firstMenu, sections: [] })
  const initialMenus = await menus.get()
  assert.equal(initialMenus.size, 1)
  await Promise.all(initialMenus.docs.map(doc => doc.ref.delete()))

  const specials = await menus.add({ name: 'Specials', status: 'published' })
  assert.deepEqual(await api(kitchen + '/menus'), [])
  await api(kitchen + '/menus', 'POST', undefined, 400)
  assert.equal((await menus.get()).size, 1)
  await specials.delete()

  const incomplete = await kitchenRef.collection('items').add({ name: 'Incomplete', internal: 'private' })
  const incompletePath = kitchen + '/items/' + incomplete.id
  assert.equal((await api(kitchen + '/items')).some(row => row.id === incomplete.id), false)
  await api(incompletePath, 'GET', undefined, 404)
  await api(incompletePath, 'PATCH', { name: 'Still incomplete' }, 409)
  assert.equal((await incomplete.get()).get('name'), 'Incomplete')
  await incomplete.delete()

  // A card needs array lengths, while Detail and publication require valid contents.
  const malformed = await menus.add({
    name: 'Card', description: '', status: 'published', visible: true, internal: 'private',
    items: [{ id: 'row', item_id: item.id, price: -1 }], sections: [{ id: 'broken' }],
  })
  assert.deepEqual(await api(kitchen + '/menus'), [{
    id: malformed.id, name: 'Card', description: '', published: false, itemCount: 1, sectionCount: 1,
  }])
  await api(kitchen + '/menus/' + malformed.id, 'GET', undefined, 404)
  assert.deepEqual((await api(itemPath)).appearsOn, [])
  await malformed.delete()

  // Existing Menus are independent documents. Catalogue creation leaves them alone.
  const stored = await menus.add({ name: 'Food', description: '', items: [], published: false })
  const foodId = stored.id
  const { id: drinksId } = await menus.add({ name: 'Drinks', description: '', items: [], published: false })
  const menu = kitchen + '/menus/' + foodId
  const drinks = kitchen + '/menus/' + drinksId
  const publicMenu = 'public-menu/' + kitchenId + '/' + foodId
  assert.deepEqual((await api(menu)).items, [])
  await api(menu + '/actions', 'POST', { action: 'add', itemId: item.id })
  const [assigned] = (await stored.get()).get('items')
  assert.equal(assigned.item_id, item.id)
  const soupId = assigned.id
  assert.ok(soupId)
  await api(menu + '/actions', 'POST', { action: 'publish' }, 403)
  await api(menu, 'PATCH', { name: 'Lunch' })
  assert.equal((await api(menu)).name, 'Lunch')
  const added = await api(menu + '/actions', 'POST', { action: 'add', itemId: second.id })
  const repeated = await api(menu + '/actions', 'POST', { action: 'add', itemId: second.id })
  assert.deepEqual(repeated.items, added.items)
  assert.deepEqual(added.items.map(row => row.item_id), [item.id, second.id])
  await api(menu + '/actions', 'POST', { action: 'remove', menuItemId: added.items[1].id })
  assert.deepEqual((await api(menu)).items, [assigned])
  await api(menu, 'PATCH', { name: 'Food' })

  // Creating in Menu Detail targets only the open Menu, regardless of category.
  const fromMenu = await api(kitchen + '/items', 'POST', { name: 'Tea', category: 'drink' }, 201)
  assert.equal((await api(menu)).items.some(row => row.item_id === fromMenu.id), false)
  await api(menu + '/actions', 'POST', { action: 'add', itemId: fromMenu.id })
  assert.equal((await db.doc('kitchens/' + kitchenId + '/items/' + fromMenu.id).get()).get('menuId'), undefined)
  const tea = (await api(menu)).items[1]
  assert.equal(tea.item_id, fromMenu.id)
  assert.deepEqual((await api(drinks)).items, [])
  await api(menu + '/actions', 'POST', { action: 'remove', menuItemId: tea.id })
  assert.deepEqual((await api(kitchen + '/items/' + fromMenu.id)).appearsOn, [])
  const catalogue = await api(kitchen + '/items')
  for (const menuId of ['../invalid', 'missing', null, foodId]) {
    await api(kitchen + '/items', 'POST', { name: 'Invalid', category: 'food', menuId }, 400)
  }
  assert.deepEqual(await api(kitchen + '/items'), catalogue)

  const editOffering = (menuItemId, changes, expected) => ({ action: 'editMenuItem', menuItemId, changes, expected })
  const price = editOffering(soupId, { price: 12.5 }, {})
  await api(menu + '/actions', 'POST', price, 409)
  await api(kitchen, 'PATCH', { identity: { currency: 'CHF' } })
  const beforeEdit = (await kitchenRef.get()).data()
  assert.equal(beforeEdit.identity.internal, 'private')
  assert.equal(beforeEdit.identity.currency, 'CHF')
  assert.deepEqual(beforeEdit.items, { internal: 'private' })
  const bistro = await api(kitchen, 'PATCH', { name: ' Bistro ' })
  assert.equal(bistro.name, 'Bistro')
  assert.deepEqual(bistro, await api(kitchen))
  const description = await api(kitchen, 'PATCH', { description: ' Lunch ' })
  assert.deepEqual(description, { ...bistro, description: 'Lunch' })
  assert.deepEqual(description, await api(kitchen))
  await api(kitchen, 'PATCH', { name: 'Denied', identity: { currency: 'USD' } }, 409)
  assert.deepEqual((await kitchenRef.get()).data(), { ...beforeEdit, name: 'Bistro', description: 'Lunch' })
  assert.deepEqual((await kitchenRef.get()).get('menus'), storedMenus)
  assert.deepEqual((await api(kitchen)).menus, safeKitchen.menus)
  await api(menu + '/actions', 'POST', editOffering(soupId, { price: 12.5 }), 409)
  await api(menu + '/actions', 'POST', price)
  await api(menu + '/actions', 'POST', editOffering(soupId, { price: -1 }, { price: 12.5 }), 400)
  await api(menu + '/actions', 'POST', { action: 'price', menuItemId: soupId, price: 0 }, 400)
  await api(menu + '/actions', 'POST', { action: 'editMenuItem', menuItemId: soupId, fields: {}, sectionIds: [] }, 400)
  await api(menu + '/actions', 'POST', editOffering(soupId, { name: 'Stale', price: 0 }, {}), 409)
  await api(itemPath, 'PATCH', { description: 'Seasonal' })
  const soup = { ...assigned, price: 12.5 }
  assert.deepEqual((await api(menu)).items, [soup])
  assert.deepEqual((await api(drinks)).items, [])

  const editMenu = body => api(menu + '/actions', 'POST', body)
  const { sections: [starter] } = await editMenu({ action: 'createSection', name: 'Starters' })
  const { sections: [, main] } = await editMenu({ action: 'createSection', name: 'Main' })
  assert.deepEqual((await api(kitchen + '/menus')).find(card => card.id === foodId), {
    id: foodId, name: 'Food', description: '', published: false, itemCount: 1, sectionCount: 2,
  })
  assert.deepEqual((await api(menu)).sections, [starter, main])
  const reordered = await editMenu({ action: 'moveSection', sectionId: main.id, direction: 'up' })
  assert.deepEqual(reordered.sections, [main, starter])
  await editMenu({ action: 'renameSection', sectionId: starter.id, name: 'Small plates' })
  assert.equal((await api(menu)).sections[1].name, 'Small plates')
  const assignSoup = editOffering(soupId, { sectionIds: [starter.id] })
  await editMenu(assignSoup)
  await editMenu(editOffering(soupId, { name: 'Soup cup' }))
  assert.equal((await api(menu)).items.find(row => row.id === soupId).price, 12.5)
  await editMenu(editOffering(soupId, { name: null }))
  const bread = await api(kitchen + '/items', 'POST', { name: 'Bread', category: 'food' }, 201)
  await editMenu({ action: 'add', itemId: bread.id })
  const breadRow = (await api(menu)).items.find(row => row.item_id === bread.id)
  await editMenu(editOffering(breadRow.id, { sectionIds: [starter.id] }))
  await editMenu({ action: 'move', menuItemId: breadRow.id, sectionId: starter.id, direction: 'up' })
  const { items: rows, sections: savedSections } = (await stored.get()).data()
  assert.deepEqual(rows, [soup, breadRow])
  assert.deepEqual(savedSections[1].menuItemIds, [breadRow.id, soupId])
  // Editing the catalogue never moves or hides an existing MenuItem.
  await stored.update({
    internal: 'private',
    sections: savedSections.map(section => ({ ...section, note: 'private' })),
    items: [{ ...rows[0], note: 'private' }, rows[1]],
  })
  assert.equal(JSON.stringify(await api(menu)).includes('private'), false)
  await api(itemPath, 'PATCH', { category: 'drink' })
  const revised = await api(itemPath, 'PATCH', { description: 'Fresh' })
  assert.equal(revised.category, 'drink')
  assert.equal(revised.description, 'Fresh')
  await api(itemPath, 'PATCH', { description: 'Seasonal' })
  assert.deepEqual((await api(menu)).items, [soup, breadRow])
  assert.deepEqual((await api(drinks)).items, [])
  assert.deepEqual((await api(itemPath)).appearsOn, [{ id: foodId, name: 'Food', menuItemId: soupId, price: 12.5 }])
  await editMenu({ action: 'removeSection', sectionId: starter.id })
  assert.deepEqual((await stored.get()).get('items'), [{ ...soup, note: 'private' }, breadRow])
  await api(menu + '/actions', 'POST', assignSoup, 409)
  await editMenu(editOffering(soupId, { price: 12.5 }, { price: 12.5 }))
  await api(itemPath, 'PATCH', { category: 'food' })
  await api(menu + '/actions', 'POST', assignSoup, 409)
  await editMenu(editOffering(soupId, { sectionIds: [main.id] }))
  await editMenu(editOffering(soupId, { sectionIds: [] }))
  assert.deepEqual((await api(menu)).sections[0].menuItemIds, [])
  await editMenu(editOffering(soupId, { sectionIds: [main.id] }))
  const placements = [soup, breadRow]
  assert.deepEqual((await api(menu)).items, placements)
  assert.equal((await stored.get()).get('items')[0].note, 'private')

  const before = await Promise.all([api('workspace'), api(kitchen), api(menu), api(itemPath)])
  await api(menu + '/actions', 'POST', { action: 'publish' }, 403)
  await assert.rejects(linkWithCredential(user, existing), { code: 'auth/credential-already-in-use' })
  assert.equal(auth.currentUser.uid, uid)
  assert.equal(auth.currentUser.isAnonymous, true)
  await api('kitchen/' + guestKitchen, 'GET', undefined, 404)
  await linkWithCredential(user, registration)
  assert.equal(auth.currentUser.uid, uid)
  assert.equal(auth.currentUser.isAnonymous, false)
  await user.getIdToken(true)
  assert.equal(await createKitchen(), undefined)
  assert.deepEqual(await Promise.all([api('workspace'), api(kitchen), api(menu), api(itemPath)]), before)
  await api(drinks + '/actions', 'POST', { action: 'publish' }, 409)

  await membership.update({ myWorkspaces: [] })
  await api(itemPath, 'PATCH', { name: 'Denied' }, 404)
  await api(itemPath, 'PATCH', { available: false }, 404)
  await api(menu + '/actions', 'POST', { action: 'publish' }, 404)
  await api(menu + '/actions', 'POST', { action: 'appearance', theme: {} }, 404)
  await api(menu + '/actions', 'POST', { action: 'removeSection', sectionId: main.id }, 404)
  await membership.update({ myWorkspaces: refs })
  assert.equal((await api(itemPath)).name, 'Soup')
  const token = await user.getIdToken()
  // Public access must work without sending an account token.
  const anonymousGet = async status => {
    const response = await fetch('http://127.0.0.1:28193/api/' + publicMenu)
    assert.equal(response.status, status)
    assert.match(response.headers.get('cache-control'), status === 200 ? /no-store/ : /no-cache|no-store/)
    return response.json()
  }
  // Exercise the customer URL without an operator session or a directory listing.
  const customerPage = async status => {
    const response = await fetch('http://127.0.0.1:28193/menu/' + kitchenId + '/' + foodId, { redirect: 'error' })
    assert.equal(response.status, status)
    assert.match(response.headers.get('cache-control'), /no-store/)
    const html = await response.text()
    if (status === 200) {
      assert.ok(/<h1[^>]*>Food<\/h1>/.test(html))
      assert.ok(/<strong[^>]*>Soup/.test(html) && html.includes('Seasonal'))
      assert.ok(!html.includes(user.uid) && !html.includes(soupId))
    } else {
      assert.ok(html.includes('Menu unavailable'))
      assert.ok(!html.includes('Seasonal'))
    }
  }
  await stored.update({ status: 'published', visible: true, public_menu_enabled: true })
  assert.equal((await api(menu)).published, false)
  await anonymousGet(404)
  await customerPage(404)
  await stored.update({ published: 'true' })
  assert.equal((await api(menu)).published, false)
  await anonymousGet(404)
  await api(menu + '/actions', 'POST', { action: 'publish' })
  const registrationData = (await app.get()).data()
  await app.update({ status: 'inactive' })
  await anonymousGet(404)
  await app.delete()
  await anonymousGet(404)
  await app.set(registrationData)
  const published = await anonymousGet(200)
  const listed = async () => (await api('public-menu')).find(card => card.kitchenId === kitchenId && card.id === foodId)
  assert.equal(await listed(), undefined)
  await api(kitchen, 'PATCH', { identity: { visible: true } })
  const card = await listed()
  assert.equal(card.name, published.name)
  assert.equal('items' in card, false)
  await api(kitchen, 'PATCH', { identity: { visible: false } })
  assert.equal(await listed(), undefined)
  assert.deepEqual(await anonymousGet(200), published)
  await customerPage(200)
  assert.equal(published.currency, 'CHF')
  assert.deepEqual(published.items, [
    { name: 'Soup', description: 'Seasonal', available: true, price: 12.5, heading: 'Main' },
    { name: 'Bread', description: '', available: true },
  ])
  assert.deepEqual(Object.keys(published).sort(), ['currency', 'description', 'items', 'kitchen', 'name'])

  const document = 'http://' + FIRESTORE_EMULATOR_HOST + '/v1/projects/' + projectId +
    '/databases/' + databaseId + '/documents/kitchens/' + kitchenId + '/menus/' + foodId
  const headers = { Authorization: 'Bearer ' + token }
  assert.equal((await fetch(document, { headers })).status, 200)
  assert.equal((await fetch(document)).status, 403)
  assert.equal((await fetch(document, { headers: { Authorization: 'Bearer ' + guestToken } })).status, 403)
  assert.equal((await fetch(document, { method: 'DELETE', headers })).status, 403)
  // A published Menu serves the saved price, including zero, on the next read.
  await editMenu(editOffering(soupId, { price: 0 }, { price: 12.5 }))
  assert.equal((await anonymousGet(200)).items[0].price, 0)
  assert.deepEqual((await api(itemPath)).appearsOn, [{ id: foodId, name: 'Food', menuItemId: soupId, price: 0 }])
  await editMenu(editOffering(soupId, { price: null }, { price: 0 }))
  assert.equal('price' in (await anonymousGet(200)).items[0], false)
  assert.deepEqual((await api(itemPath)).appearsOn, [{ id: foodId, name: 'Food', menuItemId: soupId }])
  await editMenu(price)
  await api(menu + '/actions', 'POST', { action: 'withdraw' })
  await anonymousGet(404)
  await customerPage(404)
  assert.deepEqual((await api(menu)).items, placements)
  // Custom Menus retain mixed membership and use the same appearance and publication operations.
  const custom = kitchen + '/menus/lunch'
  const lunch = db.doc('kitchens/' + kitchenId + '/menus/lunch')
  const theme = {
    colours: { accent: '#cfa85a', background: '#171717', foreground: '#f7f1e6' },
    fonts: { heading: 'Georgia', body: 'Sans' },
  }
  await lunch.create({ name: 'Lunch', description: '', items: [], public_menu_enabled: true })
  assert.equal((await api(custom)).published, true)
  await api(custom + '/actions', 'POST', { action: 'withdraw' })
  assert.equal((await api(custom)).published, false)
  await api(custom + '/actions', 'POST', { action: 'add', itemId: second.id })
  const { items: [mug, lunchSoup] } = await api(custom + '/actions', 'POST', { action: 'add', itemId: item.id })
  assert.equal(lunchSoup.item_id, item.id)
  assert.equal(mug.item_id, second.id)
  const items = [{ ...lunchSoup, price: 12.5 }, mug]
  await api(custom + '/actions', 'POST', { action: 'move', menuItemId: lunchSoup.id, sectionId: null, direction: 'up' })
  await api(custom + '/actions', 'POST', { ...price, menuItemId: lunchSoup.id })
  assert.deepEqual((await api(custom)).items, items)
  const summary = async () => (await api(kitchen + '/menus')).find(row => row.id === 'lunch')
  await api(custom + '/actions', 'POST', { action: 'appearance', theme: { ...theme, fonts: { ...theme.fonts, heading: 'Unknown' } } }, 400)
  await api(custom + '/actions', 'POST', { action: 'appearance', theme: { ...theme, colours: { ...theme.colours, foreground: theme.colours.background } } }, 400)
  const lunchCard = { id: 'lunch', name: 'Lunch', description: '', published: false, itemCount: 2, sectionCount: 0 }
  assert.deepEqual(await summary(), lunchCard)
  await api(custom + '/actions', 'POST', { action: 'appearance', theme: { ...theme, colours: { ...theme.colours, accent: '#171717' } } }, 400)
  await api(custom + '/actions', 'POST', { action: 'appearance', theme: { ...theme, colours: { ...theme.colours, accent: '#abe2dc' } } })
  assert.equal((await summary()).theme.colours.accent, '#abe2dc')
  await api(custom + '/actions', 'POST', { action: 'appearance', theme })
  assert.deepEqual((await summary()).theme, theme)
  assert.deepEqual((await api(custom)).theme, theme)
  assert.equal((await api(menu)).theme, undefined)
  const publishedMenu = await api(custom + '/actions', 'POST', { action: 'publish' })
  assert.equal(publishedMenu.published, true)
  assert.deepEqual(publishedMenu, await api(custom))
  assert.deepEqual(await summary(), { ...lunchCard, theme, published: true })
  assert.equal((await api(custom)).published, true)
  assert.equal((await lunch.get()).get('published'), true)
  const url = 'http://127.0.0.1:28193/api/public-menu/' + kitchenId + '/lunch'
  const publicLunch = await (await fetch(url)).json()
  assert.deepEqual(publicLunch.theme, theme)
  assert.deepEqual(publicLunch.items, [
    { name: 'Soup', description: 'Seasonal', available: true, price: 12.5 },
    { name: 'Mug', description: '', available: true },
  ])
  // A missing source invalidates the Menu. Its price must never move to the next Item.
  await lunch.update({ items: [{ id: 'missing-source', item_id: 'missing', price: 7 }, ...items] })
  assert.equal((await fetch(url)).status, 404)
  await api(custom + '/actions', 'POST', { action: 'publish' }, 409)
  await lunch.update({ items })
  await api(custom + '/actions', 'POST', { action: 'withdraw' })
  assert.equal((await fetch(url)).status, 404)
  assert.equal((await api(custom)).published, false)
  assert.deepEqual((await lunch.get()).data(), { name: 'Lunch', description: '', items, theme, published: false, public_menu_enabled: true })
  await api(custom + '/actions', 'POST', { action: 'remove', menuItemId: lunchSoup.id })
  assert.deepEqual((await api(custom)).items, [mug])
  assert.deepEqual((await api(menu)).items, placements)
  const { background, foreground } = theme.colours
  const historical = { background, foreground, headingFont: theme.fonts.heading, bodyFont: theme.fonts.body }
  await api(menu + '/actions', 'POST', { action: 'appearance', theme: historical }, 400)
  await stored.update({ name: 'Comida Casera', theme: historical })
  assert.deepEqual((await api(menu)).theme, theme)
  assert.deepEqual((await stored.get()).get('theme'), historical)
  const changed = { ...theme, fonts: { heading: 'Palatino', body: 'Sans' } }
  await api(menu + '/actions', 'POST', { action: 'appearance', theme: changed })
  assert.deepEqual((await api(menu)).theme, changed)
  assert.deepEqual((await stored.get()).get('theme'), { ...historical, ...changed })
  await api(custom, 'PATCH', { name: 'Food' })
  const renamed = await api(custom, 'PATCH', { description: 'Lunch specials' })
  assert.deepEqual(renamed, await api(custom))
  assert.equal(renamed.name, 'Food')
  assert.equal(renamed.description, 'Lunch specials')
  const restored = await api(custom + '/actions', 'POST', { action: 'add', itemId: item.id })
  assert.deepEqual(new Set((await api(itemPath)).appearsOn), new Set([
    { id: foodId, name: 'Comida Casera', price: 12.5, menuItemId: soupId },
    { id: 'lunch', name: 'Food', menuItemId: restored.items[1].id },
  ]))
  const drink = await api(kitchen + '/items', 'POST', { name: 'Water', category: 'drink' }, 201)
  assert.deepEqual((await api(drinks)).items, [])
  await api(custom + '/actions', 'POST', { action: 'add', itemId: drink.id })
  assert.deepEqual((await api(custom)).items.map(row => row.item_id), [second.id, item.id, drink.id])
  // Historical Items stay visible and editable before classification.
  const legacy = db.doc('kitchens/' + kitchenId + '/items/legacy')
  const legacyPath = kitchen + '/items/legacy'
  await legacy.create({ name: 'Salad', description: '', image: 'https://user@example.org/photo' })
  const salad = { id: 'legacy', name: 'Salad', description: '', available: true }
  assert.deepEqual((await api(kitchen + '/items')).find(row => row.id === legacy.id), salad)
  assert.deepEqual(await api(legacyPath), { ...salad, appearsOn: [] })
  await legacy.update({ kitchen_id: guestKitchen })
  assert.equal((await api(kitchen + '/items')).some(row => row.id === legacy.id), false)
  await api(legacyPath, 'GET', undefined, 404)
  await legacy.update({ kitchen_id: kitchenId })
  assert.deepEqual((await api(kitchen + '/items')).find(row => row.id === legacy.id), salad)
  assert.deepEqual(await api(legacyPath), { ...salad, appearsOn: [] })
  assert.deepEqual(await api(legacyPath, 'PATCH', { description: 'Fresh' }), { ...salad, description: 'Fresh' })
  assert.equal((await legacy.get()).get('category'), undefined)
  const image = 'https://example.org/salad.jpg'
  await legacy.update({ image })
  await api(legacyPath, 'PATCH', { category: 'other' }, 400)
  await api(legacyPath, 'PATCH', { category: 'drink' })
  const classified = { ...salad, description: 'Fresh', category: 'drink', image }
  assert.deepEqual(await api(legacyPath), { ...classified, appearsOn: [] })
  assert.deepEqual((await api(drinks)).items, [])

  await menus.doc(drinksId).delete()
  await api(drinks + '/actions', 'POST', { action: 'add', itemId: fromMenu.id }, 404)
  assert.equal((await api(kitchen + '/items/' + fromMenu.id)).name, 'Tea')
  assert.deepEqual(await summary(), { ...lunchCard, name: 'Food', description: 'Lunch specials', itemCount: 3, theme })
  await signOut(auth)
  await api(itemPath, 'GET', undefined, 401)
  assert.equal((await signInWithCredential(auth, existing)).user.uid, guest)
  await api(itemPath, 'GET', undefined, 404)
  assert.equal((await api('workspace')).myWorkspaces[0].id, guestKitchen)
  await signOut(auth)
  assert.equal((await signInWithCredential(auth, registration)).user.uid, uid)
  assert.deepEqual((await api(menu)).items, placements)

  await t.test('placement transition rehearsal and versioned rollback', async () => {
    const previous = {
      name: 'Plate study', description: 'Menu', theme, published: true,
      sections: [{ id: 'small', name: 'Tapas' }, { id: 'off', name: 'Empty' }],
      items: [
        { item_id: item.id, section_id: 'small', price: 0, note: 'retain' },
        { item_id: drink.id, price: 4 }, { item_id: bread.id, section_id: 'small' },
      ],
    }
    // Only rehearse an unambiguous preimage. Never infer the meaning of a duplicate or mixed layout.
    function reconcile(document) {
      const sections = document.sections ?? []
      if (document.items.every(row => row.id && !('section_id' in row)) &&
        sections.every(section => Array.isArray(section.menuItemIds))) return document
      const headings = new Map(sections.map(section => [section.id, []]))
      assert.equal(headings.size, sections.length)
      assert.ok(sections.every(section => !('menuItemIds' in section)))
      const seen = new Set()
      const items = document.items.map(({ section_id, ...row }) => {
        assert.ok(row.item_id && !('id' in row) && !seen.has(row.item_id))
        seen.add(row.item_id)
        const id = 'item:' + row.item_id
        if (section_id !== undefined) {
          assert.ok(headings.has(section_id))
          headings.get(section_id).push(id)
        }
        return { ...row, id }
      })
      return { ...document, items, sections: sections.map(section => ({ ...section, menuItemIds: headings.get(section.id) })) }
    }
    assert.throws(() => reconcile({ ...previous, items: [previous.items[0], previous.items[0]] }))
    assert.throws(() => reconcile({ ...previous, sections: [] }))
    const target = db.doc('kitchens/' + kitchenId + '/menus/rehearsal')
    await target.create(previous)
    const original = await target.get()
    const after = reconcile(original.data())
    assert.deepEqual(reconcile(previous), after)
    assert.strictEqual(reconcile(after), after)
    assert.deepEqual(after.sections[0].menuItemIds, ['item:' + item.id, 'item:' + bread.id])
    const write = await target.update({ sections: after.sections, items: after.items }, { lastUpdateTime: original.updateTime })
    assert.deepEqual((await target.get()).data(), after)
    const projected = await (await fetch('http://127.0.0.1:28193/api/public-menu/' + kitchenId + '/rehearsal')).json()
    assert.deepEqual(projected.items, [
      { heading: 'Tapas', name: 'Soup', description: 'Seasonal', available: true, price: 0 },
      { name: 'Bread', description: '', available: true }, { name: 'Water', description: '', available: true, price: 4 },
    ])
    await assert.rejects(target.update({ items: [] }, { lastUpdateTime: original.updateTime }), { code: 9 })
    await target.update({ sections: previous.sections, items: previous.items }, { lastUpdateTime: write.writeTime })
    assert.deepEqual((await target.get()).data(), original.data())
    await target.delete()
  })

  await t.test('MenuItems, cross-listing, pricing and category independence', async () => {
    async function add(name) {
      const item = await api(kitchen + '/items', 'POST', { name, category: 'food' }, 201)
      await editMenu({ action: 'add', itemId: item.id })
      return item
    }
    const patatas = await add('Patatas')
    const tortilla = await add('Tortilla de Patata')
    const zorza = await add('Zorza')
    const steak = await add('Steak')
    const menuItems = (await api(menu)).items
    const menuItemId = source => menuItems.find(row => row.item_id === source.id).id
    const tapa = menuItemId(patatas)
    assert.equal(menuItems.filter(row => row.item_id === patatas.id).length, 1)
    const taps = (await editMenu({ action: 'createSection', name: 'Tapas', description: 'Para compartir' })).sections.at(-1)
    const special = (await editMenu({ action: 'createSection', name: 'Specials' })).sections.at(-1)
    const fields = {
      name: 'Patatas · tapa',
      options: [{ id: 'a', name: 'Aioli', price: 9.5 }, { id: 'b', name: 'Bravas', description: 'Spicy', price: 9.5 }],
      extras: [{ id: 's', name: 'Extra sauce', price: 2.5 }],
    }
    await editMenu(editOffering(tapa, { ...fields, sectionIds: [taps.id, special.id] }, {}))
    const pricing = { options: fields.options, extras: fields.extras }
    const patchOffering = (changes, expected = pricing) => editOffering(tapa, changes, expected)
    await editMenu(editOffering(tapa, { name: 'Test' }))
    const renamed = (await api(menu)).items.find(row => row.id === tapa)
    assert.deepEqual(renamed.options, fields.options)
    assert.deepEqual(renamed.extras, fields.extras)
    await api(menu + '/actions', 'POST', patchOffering({ price: 0 }), 409)
    await api(menu + '/actions', 'POST', patchOffering({ extras: [] }), 400)
    const changed = await editMenu(patchOffering({ extras: [{ ...fields.extras[0], price: 0 }] }))
    const updated = changed.items.find(row => row.id === tapa)
    assert.deepEqual(updated.options, fields.options)
    assert.equal(updated.extras[0].price, 0)
    await api(menu + '/actions', 'POST', patchOffering({ extras: fields.extras }), 409)
    assert.equal((await api(menu)).items.find(row => row.id === tapa).extras[0].price, 0)
    const alternatives = fields.options.map(option => ({ ...option, price: 12 }))
    await editMenu(patchOffering({ options: alternatives }))
    await api(menu + '/actions', 'POST', patchOffering({ options: fields.options }), 409)
    await editMenu(patchOffering({ extras: fields.extras }, { extras: updated.extras }))
    await editMenu(patchOffering({ options: fields.options }, { options: alternatives }))
    await editMenu(editOffering(tapa, { name: fields.name }))
    const addSide = { action: 'addMenuItem', menuItemId: tapa, fields: { name: 'Patatas · side', price: 13 }, sectionIds: [special.id] }
    const result = await editMenu(addSide)
    const side = result.items.find(row => row.name === 'Patatas · side')
    assert.equal(side.item_id, patatas.id)
    assert.notEqual(side.id, tapa)
    const sizes = [{ id: 's', name: 'Small', price: 6 }, { id: 'm', name: 'Medium', price: 9 }, { id: 'l', name: 'Large', price: 14 }]
    await editMenu(editOffering(menuItemId(tortilla), { options: sizes, sectionIds: [taps.id, special.id] }, {}))
    await editMenu(editOffering(menuItemId(zorza), { options: [
      { id: 'z1', name: 'Mild', price: 15 }, { id: 'z2', name: 'Hot', price: 15 },
    ] }, {}))
    await editMenu(editOffering(menuItemId(steak), { options: [
      { id: 'n', name: 'Without Pommes', price: 18 }, { id: 'y', name: 'With Pommes', price: 22 },
    ], extras: [{ id: 'free', name: 'Mustard', price: 0 }] }, {}))
    await editMenu({ action: 'move', menuItemId: menuItemId(tortilla), sectionId: taps.id, direction: 'up' })
    const food = await api(menu)
    assert.deepEqual(food.sections.at(-2).menuItemIds, [menuItemId(tortilla), tapa])
    assert.deepEqual(food.sections.at(-1).menuItemIds, [tapa, side.id, menuItemId(tortilla)])
    assert.equal(food.items.length, 7)
    const path = kitchen + '/items/' + patatas.id
    const relationships = (await api(path)).appearsOn
    assert.deepEqual(relationships.map(row => row.menuItemId), [tapa, side.id])
    assert.deepEqual(relationships.map(row => row.menuItemName), [fields.name, side.name])
    assert.deepEqual(relationships[0].options, fields.options)

    const intact = (await stored.get()).data()
    for (const invalid of [
      { price: 0, options: sizes }, { options: [] }, { options: [{ id: 'a', name: 'Small' }] },
      { options: [sizes[0], sizes[0]] }, { extras: [{ id: 'x', name: 'Sauce', price: 1.001 }] },
      { options: [{ id: 'x', name: ' ', price: 0 }] }, { options: null, price: -1 }, { item_id: bread.id },
    ]) await api(menu + '/actions', 'POST', patchOffering(invalid), 400)
    await api(menu + '/actions', 'POST', { ...patchOffering({ price: 0 }), fields: {} }, 400)
    await api(menu + '/actions', 'POST', patchOffering({ name: 'Invalid', extras: null, sectionIds: [taps.id, taps.id] }), 409)
    await api(menu + '/actions', 'POST', patchOffering({ options: null, price: 0 }, {}), 409)
    await api(menu + '/actions', 'POST', editOffering(tapa, { extras: null }), 409)
    await membership.update({ myWorkspaces: [] })
    await api(menu + '/actions', 'POST', addSide, 404)
    await membership.update({ myWorkspaces: refs })
    assert.deepEqual((await stored.get()).data(), intact)
    await editMenu({ action: 'publish' })
    const customer = (await anonymousGet(200)).items
    const lines = customer.filter(line => line.name === fields.name)
    assert.equal(lines.length, 2)
    assert.deepEqual(lines[0].options, [
      { name: 'Aioli', price: 9.5 }, { name: 'Bravas', description: 'Spicy', price: 9.5 },
    ])
    assert.deepEqual(lines[1].extras, [{ name: 'Extra sauce', price: 2.5 }])
    assert.equal(lines[0].price, undefined)
    assert.equal(customer.find(line => line.heading === 'Tapas').sectionDescription, 'Para compartir')
    assert.equal(customer.find(line => line.name === 'Steak').extras[0].price, 0)
    assert.deepEqual(customer.find(line => line.name === 'Steak').options.map(row => row.price), [18, 22])
    assert.deepEqual(customer.find(line => line.name === 'Zorza').options.map(row => row.price), [15, 15])
    assert.deepEqual(customer.find(line => line.name === tortilla.name).options.map(row => row.price), [6, 9, 14])
    assert.doesNotMatch(JSON.stringify(customer), /"(id|item_id|menuItemIds|note)":/)
    // One Item is offered twice on Food and separately on Lunch.
    const other = await api(custom + '/actions', 'POST', { action: 'add', itemId: patatas.id })
    const otherId = other.items.find(row => row.item_id === patatas.id).id
    await api(custom + '/actions', 'POST', editOffering(otherId, { price: 8 }, {}))
    await api(custom + '/actions', 'POST', { action: 'publish' })
    const original = await (await fetch(url)).json()
    const menusBefore = [(await stored.get()).data(), (await lunch.get()).data()]
    for (const available of [null, 'false', 0]) await api(path, 'PATCH', { available }, 400)
    for (const available of [false, true]) {
      await api(path, 'PATCH', { available })
      assert.equal((await api(path)).available, available)
      assert.equal((await api(kitchen + '/items')).find(row => row.id === patatas.id).available, available)
      const affected = [fields.name, side.name, patatas.name]
      const expected = row => affected.includes(row.name) ? { ...row, available } : row
      assert.deepEqual((await anonymousGet(200)).items, customer.map(expected))
      assert.deepEqual((await (await fetch(url)).json()).items, original.items.map(expected))
      assert.deepEqual([(await stored.get()).data(), (await lunch.get()).data()], menusBefore)
    }
    await api(custom + '/actions', 'POST', { action: 'withdraw' })
    await api(custom + '/actions', 'POST', { action: 'remove', menuItemId: otherId })
    await api(path, 'PATCH', { category: 'merchandise' })
    assert.equal((await api(menu)).items.length, 7)
    assert.deepEqual((await anonymousGet(200)).items, customer)
    await api(path, 'PATCH', { category: 'food' })
    assert.deepEqual((await anonymousGet(200)).items, customer)
    await editMenu({ action: 'removeSection', sectionId: special.id })
    const detached = await anonymousGet(200)
    assert.equal(detached.items.filter(row => row.name === fields.name).length, 1)
    assert.equal(detached.items.find(row => row.name === side.name).price, 13)
    await editMenu({ action: 'remove', menuItemId: side.id })
    assert.equal((await api(menu)).items.length, 6)
    assert.equal((await api(path)).appearsOn.length, 1)
    await editMenu(patchOffering({ name: null, options: null, extras: null, price: 0 }))
    const now = (await api(menu)).items.find(row => row.id === tapa)
    assert.deepEqual(now, { id: tapa, item_id: patatas.id, price: 0 })
    await editMenu({ action: 'withdraw' })
    await anonymousGet(404)
  })

  await t.test('only the selected Kitchen can import and reopen a draft', async () => {
    const endpoint = kitchen + '/menu-import'
    const row = { name: 'Ginger soup', description: 'Served hot', price: '9.50', category: 'food', options: [], extras: [] }
    const draft = {
      source: 'a'.repeat(64), name: 'Winter', description: '', currency: 'CHF',
      sections: [{ name: 'Lunch', rows: [row] }],
    }
    await api(endpoint, 'POST', { ...draft, kitchen_id: 'other' }, 400)
    await api(endpoint, 'POST', { ...draft, currency: 'EUR' }, 409)
    const saved = await api(endpoint, 'POST', draft, 201)
    assert.equal(saved.itemCount, 1)
    const opened = await api(kitchen + '/menus/' + saved.id)
    assert.equal(opened.published, false)
    assert.equal(opened.items[0].price, 9.5)
    assert.deepEqual(await api(endpoint, 'POST', draft, 201), { id: saved.id, existing: true })
  })
})
