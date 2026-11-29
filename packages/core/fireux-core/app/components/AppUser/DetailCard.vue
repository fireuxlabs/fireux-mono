<template>
  <UPageCard as="section">
    <template #title><h2>App membership</h2></template>
    <template #description>You’re a member of this app.</template>
    <template #footer>
      <dl class="membership-details">
        <div>
          <dt>Role</dt>
          <dd>{{ roleLabels[membership.role] || membership.role }}</dd>
        </div>
        <div>
          <dt>Plan</dt>
          <dd>{{ planLabels[membership.subscription] || membership.subscription }}</dd>
        </div>
      </dl>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
defineProps<{
  membership: { role: string; subscription: string }
}>()

const roleLabels: Record<string, string> = { user: 'Member', admin: 'Administrator', dev: 'Developer' }
const planLabels: Record<string, string> = { free: 'Free plan', pro: 'Pro plan', business: 'Business plan' }
</script>

<style scoped>
.membership-details {
  display: flex;
  flex-wrap: wrap;
  gap: calc(var(--spacing) * 5);
}

.membership-details dt {
  color: var(--ui-text-muted);
}

.membership-details dd {
  color: var(--ui-text-highlighted);
  font-weight: var(--font-weight-medium);
}
</style>
