// projects/fireux/lifeguard-community/app/plugins/community.client.ts
export default defineNuxtPlugin({
  enforce: 'post',
  setup() {
    const { member, reset } = useCommunityDemo()
    watch(() => member.value?.uid, reset, { flush: 'sync' })
  },
})
