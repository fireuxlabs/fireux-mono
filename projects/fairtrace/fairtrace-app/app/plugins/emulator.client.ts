import { connectAuthEmulator, getAuth } from 'firebase/auth'

// Core installs VueFire on the default Firebase App.
export default defineNuxtPlugin({
  enforce: 'post',
  setup() {
    connectAuthEmulator(getAuth(), 'http://127.0.0.1:28891', { disableWarnings: true })
  },
})
