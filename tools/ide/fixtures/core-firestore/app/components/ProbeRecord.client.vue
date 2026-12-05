<script setup lang="ts">
import { doc } from 'firebase/firestore'
import { useDocument } from 'vuefire'

const { uid } = defineProps<{ uid: string }>()
const db = useDatabaseClient()
const record = useDocument(doc(db, 'accounts', uid, 'records', 'probe'))
</script>

<template>
  <output id="record">{{ record?.value }}</output>
</template>
