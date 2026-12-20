export default defineNitroPlugin(() => {
  const { firebase } = useRuntimeConfig()
  if (firebase.projectId !== 'demo-fireux-fairtrace' || firebase.databaseId !== 'fairtrace'
    || process.env.FIREBASE_AUTH_EMULATOR_HOST !== '127.0.0.1:28891'
    || process.env.FIRESTORE_EMULATOR_HOST !== '127.0.0.1:28892') {
    throw new Error('FairTrace requires local emulators. Run pnpm dev:fairtrace from the repository root.')
  }
})
