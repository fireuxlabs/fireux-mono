import assert from 'node:assert/strict'
import { initializeApp, deleteApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'

assert.equal(process.env.GCLOUD_PROJECT, 'demo-fireux-fairtrace')
assert.equal(process.env.FIRESTORE_EMULATOR_HOST, '127.0.0.1:28892')

const admin = initializeApp({ projectId: process.env.GCLOUD_PROJECT })
try {
  await getFirestore(admin, 'fairtrace').doc('apps/fairtrace-app').create({
    role: 'global', ecosystem_id: 'fairtrace', status: 'active',
  })
} finally {
  await deleteApp(admin)
}
