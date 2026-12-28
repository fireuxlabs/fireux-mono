// packages/core/fireux-core/server/plugins/firebase.ts
export default defineNitroPlugin((nitro) => {
  nitro.hooks.hook('request', (event) => {
    const { firebase, public: { firebaseClient } } = useRuntimeConfig(event)
    if (!firebaseClient) return

    // Project runtime overrides apply to both SDKs. Only browser settings cross the boundary.
    const { projectId, apiKey, authDomain } = firebase
    Object.assign(firebaseClient, { projectId, apiKey, authDomain })
  })
})
