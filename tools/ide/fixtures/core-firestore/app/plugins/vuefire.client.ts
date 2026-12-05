import { VueFire } from 'vuefire'

export default defineNuxtPlugin(({ vueApp }) => {
  vueApp.use(VueFire, { firebaseApp: useDatabaseClient().app })
})
