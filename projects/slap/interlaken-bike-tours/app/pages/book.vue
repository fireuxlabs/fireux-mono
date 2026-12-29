<!-- projects/slap/interlaken-bike-tours/app/pages/book.vue -->
<template>
  <Booking v-if="local" />
  <LandingEnquiry v-else />
</template>
<script setup lang="ts">
const local = import.meta.dev && useRuntimeConfig().public.localBooking === true
definePageMeta({
  layout: 'default',
  nav: {
    key: 'tour-booking',
    label: 'Book a tour',
    order: 10,
    desktop: true,
    mobile: true,
  },
})
</script>
