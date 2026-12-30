<!-- packages/extensions/fireux-businesses/src/runtime/business/components/Collection/Manager.vue -->
<template>
  <section>
    <UAlert v-if="error" title="Could not load businesses." color="error" />
    <p v-else-if="pending && !businesses.length" role="status">Loading businesses…</p>
    <p v-else-if="!businesses.length">No businesses available.</p>
    <ul v-if="businesses.length">
      <li v-for="business in businesses" :key="business.id">
        <ULink :to="`/businesses/${encodeURIComponent(business.id)}`">
          {{ business.name }}
        </ULink>
      </li>
    </ul>
    <UButton v-if="hasMore" label="Load more" :loading="loadingMore" @click="loadMore" />
    <p v-if="loadMoreError" role="alert">Could not load more businesses.</p>
  </section>
</template>

<script setup lang="ts">
import { useBusinessCollection } from '../../composables/useBusinessCollection'

const { businesses, error, pending, hasMore, loadingMore, loadMore, loadMoreError } = useBusinessCollection()
</script>
