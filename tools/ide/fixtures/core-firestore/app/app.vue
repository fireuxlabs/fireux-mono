<script setup lang="ts">
import { createUserWithEmailAndPassword, getAuth, signOut } from 'firebase/auth'
import { useCurrentUser, useIsCurrentUserLoaded } from 'vuefire'
import { collection, deleteDoc, doc, getDocFromServer, getDocsFromServer, getFirestore, setDoc, updateDoc } from 'firebase/firestore'

const { databaseId } = useRuntimeConfig().public.fixtureFirebase
const { $fixtureFirestore } = useNuxtApp()
const ready = import.meta.client ? useIsCurrentUserLoaded() : ref(false)
const user = import.meta.client ? useCurrentUser() : ref(null)
const result = ref('waiting')
const checks: string[] = []
const routing = useRoute().query.routing === '1'

onMounted(async () => {
  if (!routing) return
  try {
    const db = $fixtureFirestore!
    const snapshot = await getDocFromServer(doc(db, 'routing', 'probe'))
    const server = await $fetch<{ value: string }>('/api/routing-probe')
    check(snapshot.get('value') === databaseId, 'Browser read from ' + databaseId)
    check(server.value === databaseId, 'Admin read from ' + databaseId)
    result.value = `PASS\n${checks.join('\n')}`
  } catch (error) {
    result.value = `FAIL ${String(error)}\n${checks.join('\n')}`
  }
})

function check(condition: unknown, label: string) {
  if (!condition) throw new Error(label)
  checks.push(label)
}

async function denied(operation: () => Promise<unknown>, label: string) {
  const error = await operation().then(() => null, error => error)
  check(error?.code === 'permission-denied', label)
}

async function observed(value: string) {
  for (let attempt = 0; attempt < 200; attempt++) {
    if ((document.querySelector('#record')?.textContent ?? '') === value) return
    await new Promise(resolve => setTimeout(resolve, 50))
  }
  throw new Error(`Live view did not settle to "${value}"`)
}

async function run() {
  try {
    const db = $fixtureFirestore!
    const auth = getAuth(db.app)
    check(auth.emulatorConfig?.port === 19098, 'Auth and Firestore share a Firebase app')
    await signOut(auth)
    check(db === getFirestore(db.app, databaseId), 'SDK reuses the database connection')
    const runId = crypto.randomUUID()
    const alice = await createUserWithEmailAndPassword(auth, `alice-${runId}@example.test`, 'test-password')
    const records = collection(db, 'accounts', alice.user.uid, 'records')
    const probe = doc(records, 'probe')
    await setDoc(probe, { value: 'created' })
    await observed('created')
    const created = (await getDocFromServer(probe)).data()
    if (created?.value !== 'created') {
      throw new Error(`Client create and read returned ${JSON.stringify(created)}`)
    }
    check(true, 'Client create and read')
    check((await getDocsFromServer(records)).size === 1, 'Client collection read')
    await updateDoc(probe, { value: 'updated by client' })
    await observed('updated by client')
    await denied(() => updateDoc(probe, { value: 1 }), 'Rules reject invalid updates')
    await denied(() => setDoc(doc(records, 'invalid'), { value: 'x'.repeat(81) }), 'Rules reject invalid creates')
    const unauthenticated = await $fetch('/api/rename-probe', { method: 'POST' })
      .then(() => null, error => error)
    check(unauthenticated?.status === 401, 'Nitro rejects missing identity')
    const token = await alice.user.getIdToken()
    const response = await $fetch('/api/rename-probe', {
      method: 'POST',
      headers: { authorization: `Bearer ${token}` },
    })
    check(response.uid === alice.user.uid, 'Nitro verifies identity and completes Admin CRUD')
    await observed('updated by Nitro')
    check(true, 'VueFire receives the Nitro update')

    await signOut(auth)
    await observed('')
    await denied(() => getDocFromServer(probe), 'Rules reject signed-out reads')
    const bob = await createUserWithEmailAndPassword(auth, `bob-${runId}@example.test`, 'test-password')
    const bobProbe = doc(db, 'accounts', bob.user.uid, 'records', 'probe')
    await setDoc(bobProbe, { value: 'Bob only' })
    await observed('Bob only')
    await denied(() => getDocFromServer(probe), 'Rules reject cross-account reads')
    await denied(() => getDocsFromServer(records), 'Rules reject cross-account collection reads')
    await denied(() => updateDoc(probe, { value: 'forbidden' }), 'Rules reject cross-account updates')
    await denied(() => deleteDoc(probe), 'Rules reject cross-account deletes')
    await denied(() => setDoc(doc(records, 'new'), { value: 'forbidden' }), 'Rules reject cross-account creates')
    check(document.querySelector('#record')?.textContent === 'Bob only', 'VueFire shows only the current account')
    await deleteDoc(bobProbe)
    await observed('')
    check(!(await getDocFromServer(bobProbe)).exists(), 'Client delete and live removal')
    await signOut(auth)
    result.value = `PASS\n${checks.join('\n')}`
  } catch (error) {
    result.value = `FAIL ${String(error)}\n${checks.join('\n')}`
  }
}
</script>

<template>
  <ProbeRecord v-if="user" :key="user.uid" :uid="user.uid" />
  <button v-if="!routing" type="button" :disabled="!ready" @click="run">Run checks</button>
  <pre id="result">{{ result }}</pre>
</template>
