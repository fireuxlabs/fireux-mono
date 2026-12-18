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
    assert.equal(response.status, status, method + ' ' + path + ' returned ' + response.status)
    if (path === 'workspace' || path === 'app-user') {
      // Nitro replaces Cache-Control on 404 error responses.
      assert.equal(response.headers.get('cache-control'), status === 404 ? 'no-cache' : 'private, no-store')
    }
    return response.json()
  }

  const provision = () => api('kitchen/workspace/provision', 'POST')
  await api('app-user', 'POST', undefined, 401)
  await api('workspace', 'GET', undefined, 401)
  const google = sub => GoogleAuthProvider.credential(JSON.stringify({
    sub, email: sub + '@example.test', email_verified: true,
  }))
  const existing = google('existing')
  const registration = google('operator')
  const guestUser = (await signInAnonymously(auth)).user
  const guest = guestUser.uid
  const guestToken = await guestUser.getIdToken()
  await api('kitchen/workspace/provision', 'POST', undefined, 403)
  await api('app-user', 'POST')
  await provision()
  const guestKitchen = (await api('workspace')).myWorkspaces[0].id
  assert.notEqual(guestKitchen, guest)
  await api('kitchen/' + guestKitchen + '/menus/food', 'PATCH', { action: 'publish' }, 403)
  await linkWithCredential(guestUser, existing)
  await signOut(auth)
  await api('workspace', 'GET', undefined, 401)

  const { user } = await signInAnonymously(auth)
  const uid = user.uid
  assert.notEqual(uid, guest)
  const membership = db.doc('apps/misebox-app/users/' + uid)
  const missing = await api('workspace', 'GET', undefined, 404)
  assert.equal(missing.data.code, 'APP_MEMBERSHIP_NOT_FOUND')
  assert.equal((await membership.get()).exists, false)
  const member = await api('app-user', 'POST')
  assert.deepEqual((await membership.get()).data(), {})
  assert.deepEqual(member, { appId: 'misebox-app', uid })
  const empty = { ...member, myWorkspaces: [] }
  assert.deepEqual(await api('workspace'), empty)
  for (const malformed of [null, {}, [{ type: 'kitchen', id: 'bad/id' }], [{ type: 'kitchen', id: 'k', extra: 1 }]]) {
    await membership.update({ myWorkspaces: malformed })
    await api('workspace', 'GET', undefined, 409)
    await api('kitchen/workspace/provision', 'POST', undefined, 409)
    assert.deepEqual((await membership.get()).get('myWorkspaces'), malformed)
  }
  await membership.update({ myWorkspaces: [], internal: 'private' })
  assert.deepEqual(await api('workspace'), empty)
  await api('kitchen/' + guestKitchen, 'GET', undefined, 404)
  await api('kitchen/' + guestKitchen + '/items', 'POST', { name: 'Other', category: 'food' }, 404)

  const results = await Promise.all([provision(), provision()])
  assert.deepEqual(results.map(r => r.created).sort(), [false, true])
  const kitchenId = (await api('workspace')).myWorkspaces[0].id
  assert.notEqual(kitchenId, uid)
  const kitchen = 'kitchen/' + kitchenId
  const menu = kitchen + '/menus/food'
  const publicMenu = 'public-menu/' + kitchenId + '/food'
  const refs = [{ type: 'kitchen', id: kitchenId }]
  assert.deepEqual((await api('workspace')).myWorkspaces, refs)
  const defaults = await api(kitchen + '/menus')
  assert.deepEqual(defaults.map(m => m.id), ['food', 'drinks', 'merchandise'])
  assert.ok(defaults.every(m => m.itemCount === 0 && m.published === false && !('description' in m)))
  await membership.update({ myWorkspaces: [...refs, { type: 'project', id: 'existing' }] })
  assert.equal((await provision()).created, false)
  assert.deepEqual(await api('app-user', 'POST'), member)
  assert.deepEqual(await api('workspace'), { ...member, myWorkspaces: [...refs, { type: 'project', id: 'existing' }] })
  assert.equal((await membership.get()).get('internal'), 'private')

  await api(menu, 'PATCH', { action: 'publish' }, 403)
  await api(kitchen + '/items', 'POST', { name: 'Invalid', category: 'food', price: 3 }, 400)
  await api(kitchen + '/items', 'POST', { name: 'Missing category' }, 400)
  const [item, second] = await Promise.all([
    api(kitchen + '/items', 'POST', { name: 'Soup', category: 'food' }, 201),
    api(kitchen + '/items', 'POST', { name: 'Mug', category: 'merchandise' }, 201),
  ])
  assert.notEqual(item.id, second.id)
  assert.equal('image' in item, false)
  const automatic = id => ({ id: 'item:' + id, item_id: id })
  assert.deepEqual((await api(kitchen + '/menus/merchandise')).items, [automatic(second.id)])
  const itemPath = kitchen + '/items/' + item.id
  const soupId = automatic(item.id).id
  const price = { action: 'price', menuItemId: soupId, price: 12.5 }
  await api(menu, 'PATCH', price, 409)
  await api(kitchen, 'PATCH', { currency: 'CHF' })
  await api(menu, 'PATCH', price)
  await api(menu, 'PATCH', { ...price, price: -1 }, 400)
  await api(menu, 'PATCH', { action: 'remove', menuItemId: soupId }, 409)
  await api(itemPath, 'PATCH', { description: 'Seasonal' })
  const soup = { ...automatic(item.id), price: 12.5 }
  assert.deepEqual((await api(menu)).items, [soup])
  assert.deepEqual((await api(kitchen + '/menus/drinks')).items, [])

  const editMenu = body => api(menu, 'PATCH', body)
  const configure = (menuItemId, fields, ...sectionIds) => ({ action: 'editOffering', menuItemId, fields, sectionIds })
  const { sections: [starter] } = await editMenu({ action: 'createSection', name: 'Starters' })
  const { sections: [, main] } = await editMenu({ action: 'createSection', name: 'Main' })
  const gallery = await api(kitchen + '/menus')
  assert.equal(gallery.find(entry => entry.id === 'food').sectionCount, 2)
  assert.equal(gallery.find(entry => entry.id === 'drinks').sectionCount, 0)
  assert.deepEqual(gallery.find(entry => entry.id === 'drinks').categories, [])
  assert.deepEqual(gallery.find(entry => entry.id === 'food').categories, ['food'])
  const reordered = await editMenu({ action: 'moveSection', sectionId: main.id, direction: 'up' })
  assert.deepEqual(reordered.sections, [main, starter])
  await editMenu({ action: 'renameSection', sectionId: starter.id, name: 'Small plates' })
  assert.equal((await api(menu)).sections[1].name, 'Small plates')
  const assignSoup = configure(soupId, { price: 12.5 }, starter.id)
  await editMenu(assignSoup)
  const bread = await api(kitchen + '/items', 'POST', { name: 'Bread', category: 'food' }, 201)
  const breadRow = automatic(bread.id)
  await editMenu(configure(breadRow.id, {}, starter.id))
  await editMenu({ action: 'move', menuItemId: breadRow.id, sectionId: starter.id, direction: 'up' })
  const stored = db.doc('kitchens/' + kitchenId + '/menus/food')
  const rows = (await stored.get()).get('items')
  assert.deepEqual(rows, [soup, breadRow])
  assert.deepEqual((await stored.get()).get('sections')[1].menuItemIds, [breadRow.id, soupId])
  // A category change hides the offering without discarding its configuration.
  await stored.update({ items: [{ ...rows[0], note: 'private' }, rows[1]] })
  await api(itemPath, 'PATCH', { category: 'drink' })
  const revised = await api(itemPath, 'PATCH', { description: 'Fresh' })
  assert.equal(revised.category, 'drink')
  assert.equal(revised.description, 'Fresh')
  await api(itemPath, 'PATCH', { description: 'Seasonal' })
  assert.deepEqual((await api(menu)).items, [breadRow])
  assert.deepEqual((await api(itemPath)).appearsOn, [{ id: 'drinks', name: 'Drinks', menuItemId: soupId }])
  await editMenu({ action: 'removeSection', sectionId: starter.id })
  assert.deepEqual((await stored.get()).get('items'), [{ ...soup, note: 'private' }, breadRow])
  await api(menu, 'PATCH', assignSoup, 404)
  await api(menu, 'PATCH', price, 404)
  await api(itemPath, 'PATCH', { category: 'food' })
  await api(menu, 'PATCH', assignSoup, 409)
  await editMenu(configure(soupId, { price: 12.5 }, main.id))
  await editMenu(configure(soupId, { price: 12.5 }))
  assert.deepEqual((await api(menu)).sections[0].menuItemIds, [])
  await editMenu(configure(soupId, { price: 12.5 }, main.id))
  const placements = [soup, breadRow]
  assert.deepEqual((await api(menu)).items, placements)
  assert.equal((await stored.get()).get('items')[0].note, 'private')

  const before = await Promise.all([api('workspace'), api(kitchen), api(menu), api(itemPath)])
  await api(menu, 'PATCH', { action: 'publish' }, 403)
  await assert.rejects(linkWithCredential(user, existing), { code: 'auth/credential-already-in-use' })
  assert.equal(auth.currentUser.uid, uid)
  assert.equal(auth.currentUser.isAnonymous, true)
  await api('kitchen/' + guestKitchen, 'GET', undefined, 404)
  await linkWithCredential(user, registration)
  assert.equal(auth.currentUser.uid, uid)
  assert.equal(auth.currentUser.isAnonymous, false)
  await user.getIdToken(true)
  assert.equal((await provision()).created, false)
  assert.deepEqual(await Promise.all([api('workspace'), api(kitchen), api(menu), api(itemPath)]), before)
  await api(kitchen + '/menus/drinks', 'PATCH', { action: 'publish' }, 409)

  await membership.update({ myWorkspaces: [] })
  await api(itemPath, 'PATCH', { name: 'Denied' }, 404)
  await api(menu, 'PATCH', { action: 'publish' }, 404)
  await api(menu, 'PATCH', { action: 'edit', theme: {} }, 404)
  await api(menu, 'PATCH', { action: 'removeSection', sectionId: main.id }, 404)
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
  await anonymousGet(404)
  await api(menu, 'PATCH', { action: 'publish' })
  const published = await anonymousGet(200)
  assert.equal(published.currency, 'CHF')
  assert.deepEqual(published.items, [
    { name: 'Soup', description: 'Seasonal', price: 12.5, heading: 'Main' },
    { name: 'Bread', description: '' },
  ])
  assert.deepEqual(Object.keys(published).sort(), ['currency', 'description', 'items', 'kitchen', 'name'])

  const document = 'http://' + FIRESTORE_EMULATOR_HOST + '/v1/projects/' + projectId +
    '/databases/' + databaseId + '/documents/kitchens/' + kitchenId + '/menus/food'
  const headers = { Authorization: 'Bearer ' + token }
  assert.equal((await fetch(document, { headers })).status, 200)
  assert.equal((await fetch(document)).status, 403)
  assert.equal((await fetch(document, { headers: { Authorization: 'Bearer ' + guestToken } })).status, 403)
  assert.equal((await fetch(document, { method: 'DELETE', headers })).status, 403)
  // A published Menu serves the saved price, including zero, on the next read.
  await editMenu({ ...price, price: 0 })
  assert.equal((await anonymousGet(200)).items[0].price, 0)
  assert.deepEqual((await api(itemPath)).appearsOn, [{ id: 'food', name: 'Food', menuItemId: soupId, price: 0 }])
  await editMenu({ ...price, price: null })
  assert.equal('price' in (await anonymousGet(200)).items[0], false)
  assert.deepEqual((await api(itemPath)).appearsOn, [{ id: 'food', name: 'Food', menuItemId: soupId }])
  await editMenu(price)
  await api(menu, 'PATCH', { action: 'withdraw' })
  await anonymousGet(404)
  assert.deepEqual((await api(menu)).items, placements)
  // Custom Menus retain mixed membership and use the same appearance and publication operations.
  const custom = kitchen + '/menus/lunch'
  const lunch = db.doc('kitchens/' + kitchenId + '/menus/lunch')
  const theme = { accent: '#cfa85a', background: '#171717', foreground: '#f7f1e6', headingFont: 'Georgia', bodyFont: 'Sans' }
  await lunch.create({ name: 'Lunch', description: '', items: [] })
  await api(custom, 'PATCH', { action: 'add', itemId: second.id })
  const { items: [mug, lunchSoup] } = await api(custom, 'PATCH', { action: 'add', itemId: item.id })
  assert.equal(lunchSoup.item_id, item.id)
  assert.equal(mug.item_id, second.id)
  const items = [{ ...lunchSoup, price: 12.5 }, mug]
  await api(custom, 'PATCH', { action: 'move', menuItemId: lunchSoup.id, sectionId: null, direction: 'up' })
  await api(custom, 'PATCH', { ...price, menuItemId: lunchSoup.id })
  assert.deepEqual((await api(custom)).items, items)
  const summary = async () => (await api(kitchen + '/menus')).find(row => row.id === 'lunch')
  await api(custom, 'PATCH', { action: 'edit', theme: { ...theme, headingFont: 'Unknown' } }, 400)
  await api(custom, 'PATCH', { action: 'edit', theme: { ...theme, foreground: theme.background } }, 400)
  assert.deepEqual((await summary()).categories, ['food', 'merchandise'])
  await api(custom, 'PATCH', { action: 'edit', theme: { ...theme, accent: '#171717' } }, 400)
  await api(custom, 'PATCH', { action: 'edit', theme: { ...theme, accent: '#abe2dc' } })
  assert.equal((await summary()).theme.accent, '#abe2dc')
  await api(custom, 'PATCH', { action: 'edit', theme })
  assert.deepEqual((await summary()).theme, theme)
  assert.deepEqual((await api(custom)).theme, theme)
  assert.equal((await api(menu)).theme, undefined)
  assert.deepEqual(await api(custom, 'PATCH', { action: 'publish' }), { id: 'lunch', public_menu_enabled: true })
  assert.equal((await summary()).published, true)
  const url = 'http://127.0.0.1:28193/api/public-menu/' + kitchenId + '/lunch'
  const publicLunch = await (await fetch(url)).json()
  assert.deepEqual(publicLunch.theme, theme)
  assert.deepEqual(publicLunch.items, [
    { name: 'Soup', description: 'Seasonal', price: 12.5 },
    { name: 'Mug', description: '' },
  ])
  // A missing source invalidates the Menu. Its price must never move to the next Item.
  await lunch.update({ items: [{ id: 'missing-source', item_id: 'missing', price: 7 }, ...items] })
  assert.equal((await fetch(url)).status, 404)
  await api(custom, 'PATCH', { action: 'publish' }, 409)
  await lunch.update({ items })
  await api(custom, 'PATCH', { action: 'withdraw' })
  assert.equal((await fetch(url)).status, 404)
  assert.equal((await summary()).published, false)
  assert.deepEqual((await lunch.get()).data(), { name: 'Lunch', description: '', items, theme, public_menu_enabled: false })
  await api(custom, 'PATCH', { action: 'remove', menuItemId: lunchSoup.id })
  assert.deepEqual((await api(custom)).items, [mug])
  assert.deepEqual((await api(menu)).items, placements)
  assert.deepEqual((await summary()).categories, ['merchandise'])
  const { background, foreground, headingFont, bodyFont } = theme
  const historical = { background, foreground, headingFont, bodyFont }
  await stored.update({ name: 'Comida Casera', theme: historical })
  assert.deepEqual((await api(menu)).theme, theme)
  assert.deepEqual((await stored.get()).get('theme'), historical)
  await api(custom, 'PATCH', { action: 'edit', name: 'Food' })
  const renamed = await api(custom, 'PATCH', { action: 'edit', description: 'Lunch specials' })
  assert.equal(renamed.name, 'Food')
  assert.equal(renamed.description, 'Lunch specials')
  const restored = await api(custom, 'PATCH', { action: 'add', itemId: item.id })
  assert.deepEqual((await api(itemPath)).appearsOn, [
    { id: 'food', name: 'Comida Casera', price: 12.5, menuItemId: soupId },
    { id: 'lunch', name: 'Food', menuItemId: restored.items[1].id },
  ])
  const drink = await api(kitchen + '/items', 'POST', { name: 'Water', category: 'drink' }, 201)
  await api(custom, 'PATCH', { action: 'add', itemId: drink.id })
  assert.deepEqual((await summary()).categories, ['food', 'drink', 'merchandise'])
  // Historical Items stay visible and editable before classification.
  const legacy = db.doc('kitchens/' + kitchenId + '/items/legacy')
  const legacyPath = kitchen + '/items/legacy'
  await legacy.create({ name: 'Salad', description: '', image: 'https://user@example.org/photo' })
  const salad = { id: 'legacy', name: 'Salad', description: '' }
  assert.deepEqual((await api(kitchen + '/items')).find(row => row.id === legacy.id), salad)
  assert.deepEqual(await api(legacyPath), { ...salad, appearsOn: [] })
  assert.deepEqual(await api(legacyPath, 'PATCH', { description: 'Fresh' }), { ...salad, description: 'Fresh' })
  assert.equal((await legacy.get()).get('category'), undefined)
  const image = 'https://example.org/salad.jpg'
  await legacy.update({ image })
  await api(legacyPath, 'PATCH', { category: 'other' }, 400)
  await api(legacyPath, 'PATCH', { category: 'drink' })
  const classified = { ...salad, description: 'Fresh', category: 'drink', image }
  assert.deepEqual((await api(kitchen + '/menus/drinks')).catalogue.find(row => row.id === legacy.id), classified)
  assert.deepEqual(await api(legacyPath), { ...classified, appearsOn: [{ id: 'drinks', name: 'Drinks', menuItemId: 'item:legacy' }] })

  await db.doc('kitchens/' + kitchenId + '/menus/drinks').delete()
  assert.deepEqual((await summary()).categories, ['food', 'drink', 'merchandise'])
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
      name: 'Plate study', description: 'Menu', theme, public_menu_enabled: true,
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
        const id = automatic(row.item_id).id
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
    assert.deepEqual(after.sections[0].menuItemIds, [soupId, breadRow.id])
    const write = await target.update({ sections: after.sections, items: after.items }, { lastUpdateTime: original.updateTime })
    assert.deepEqual((await target.get()).data(), after)
    const projected = await (await fetch('http://127.0.0.1:28193/api/public-menu/' + kitchenId + '/rehearsal')).json()
    assert.deepEqual(projected.items, [
      { heading: 'Tapas', name: 'Soup', description: 'Seasonal', price: 0 },
      { name: 'Bread', description: '' }, { name: 'Water', description: '', price: 4 },
    ])
    await assert.rejects(target.update({ items: [] }, { lastUpdateTime: original.updateTime }), { code: 9 })
    await target.update({ sections: previous.sections, items: previous.items }, { lastUpdateTime: write.writeTime })
    assert.deepEqual((await target.get()).data(), original.data())
    await target.delete()
  })

  await t.test('commercial offerings, cross-listing, pricing and restoration', async () => {
    const add = name => api(kitchen + '/items', 'POST', { name, category: 'food' }, 201)
    const patatas = await add('Patatas')
    const tortilla = await add('Tortilla de Patata')
    const zorza = await add('Zorza')
    const steak = await add('Steak')
    const newRows = (await api(menu)).items.filter(row => row.item_id === patatas.id)
    assert.deepEqual(newRows, [automatic(patatas.id)])
    const tapa = newRows[0].id
    const taps = (await editMenu({ action: 'createSection', name: 'Tapas', description: 'Para compartir' })).sections.at(-1)
    const special = (await editMenu({ action: 'createSection', name: 'Specials' })).sections.at(-1)
    const fields = {
      name: 'Patatas · tapa',
      options: [{ id: 'a', name: 'Aioli', price: 9.5 }, { id: 'b', name: 'Bravas', description: 'Spicy', price: 9.5 }],
      extras: [{ id: 's', name: 'Extra sauce', price: 2.5 }],
    }
    await editMenu(configure(tapa, fields, taps.id, special.id))
    const addSide = { ...configure(tapa, { name: 'Patatas · side', price: 13 }, special.id), action: 'addOffering' }
    const result = await editMenu(addSide)
    const side = result.items.find(row => row.name === 'Patatas · side')
    assert.equal(side.item_id, patatas.id)
    assert.notEqual(side.id, tapa)
    const sizes = [{ id: 's', name: 'Small', price: 6 }, { id: 'm', name: 'Medium', price: 9 }, { id: 'l', name: 'Large', price: 14 }]
    await editMenu(configure(automatic(tortilla.id).id, { options: sizes }, taps.id, special.id))
    await editMenu(configure(automatic(zorza.id).id, { options: [
      { id: 'z1', name: 'Mild', price: 15 }, { id: 'z2', name: 'Hot', price: 15 },
    ] }))
    await editMenu(configure(automatic(steak.id).id, { options: [
      { id: 'n', name: 'Without Pommes', price: 18 }, { id: 'y', name: 'With Pommes', price: 22 },
    ], extras: [{ id: 'free', name: 'Mustard', price: 0 }] }))
    await editMenu({ action: 'move', menuItemId: automatic(tortilla.id).id, sectionId: taps.id, direction: 'up' })
    const food = await api(menu)
    assert.deepEqual(food.sections.at(-2).menuItemIds, [automatic(tortilla.id).id, tapa])
    assert.deepEqual(food.sections.at(-1).menuItemIds, [tapa, side.id, automatic(tortilla.id).id])
    assert.equal(food.items.length, 7)
    const foodSummary = async () => (await api(kitchen + '/menus')).find(m => m.id === 'food')
    assert.equal((await foodSummary()).itemCount, 7)
    const path = kitchen + '/items/' + patatas.id
    const relationships = (await api(path)).appearsOn
    assert.deepEqual(relationships.map(row => row.menuItemId), [tapa, side.id])
    assert.deepEqual(relationships[0].options, fields.options)

    const intact = (await stored.get()).data()
    for (const invalid of [
      { price: 0, options: sizes }, { options: [] }, { options: [{ id: 'a', name: 'Small' }] },
      { options: [sizes[0], sizes[0]] }, { extras: [{ id: 'x', name: 'Sauce', price: 1.001 }] },
      { options: [{ id: 'x', name: ' ', price: 0 }] }, { price: -1 }, { item_id: bread.id },
    ]) await api(menu, 'PATCH', configure(tapa, invalid), 400)
    await api(menu, 'PATCH', configure(tapa, fields, taps.id, taps.id), 409)
    await api(menu, 'PATCH', { action: 'price', menuItemId: tapa, price: 0 }, 409)
    await membership.update({ myWorkspaces: [] })
    await api(menu, 'PATCH', addSide, 404)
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
    await api(path, 'PATCH', { category: 'merchandise' })
    assert.equal((await foodSummary()).itemCount, 5)
    assert.equal((await anonymousGet(200)).items.some(row => row.name.startsWith('Patatas')), false)
    await api(path, 'PATCH', { category: 'food' })
    assert.deepEqual((await anonymousGet(200)).items, customer)
    await editMenu({ action: 'removeSection', sectionId: special.id })
    const detached = await anonymousGet(200)
    assert.equal(detached.items.filter(row => row.name === fields.name).length, 1)
    assert.equal(detached.items.find(row => row.name === side.name).price, 13)
    await editMenu({ action: 'remove', menuItemId: side.id })
    assert.equal((await foodSummary()).itemCount, 6)
    assert.equal((await api(path)).appearsOn.length, 1)
    await editMenu(configure(tapa, { price: 0 }, taps.id))
    const now = (await api(menu)).items.find(row => row.id === tapa)
    assert.deepEqual(now, { ...automatic(patatas.id), price: 0 })
    await editMenu({ action: 'withdraw' })
    await anonymousGet(404)
  })
})
