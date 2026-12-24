<!-- projects/misebox/misebox-app/app/components/MenuStudio/Content.vue -->
<template>
  <UPageHeader title="Menu Studio" description="Start with a blank Menu or upload a PDF or photo. Preview your Menu as a guest and sign in when you’re ready to publish.">
    <template #links>
      <ClientOnly>
        <KitchenMenuCreate v-if="user" :destination="studioLink" />
        <UButton v-else to="/account" label="Sign in to create a Menu" />
      </ClientOnly>
    </template>
  </UPageHeader>
  <div class="workspace-heading">
    <h2 class="text-2xl font-semibold">{{ entityId ? 'Your Menus' : 'Your account' }}</h2>
    <UserPill />
  </div>
</template>

<script setup lang="ts">
const { user } = useAuth()
const { entityId } = useWorkspace()
</script>
