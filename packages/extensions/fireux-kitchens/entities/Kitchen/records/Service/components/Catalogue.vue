<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Service/components/Catalogue.vue -->
<template>
  <section class="service-catalogue">
    <header class="service-catalogue-header">
      <h2 class="title title--editorial service-catalogue-title">Kitchen Services</h2>
      <p class="service-catalogue-context">
        <template v-if="collection">{{ collection.kitchenName }} · </template>{{ services.length }} capabilities
      </p>
    </header>

    <UAlert v-if="error" color="error" title="Could not load saved Service settings" />
    <p v-else-if="collection" class="service-catalogue-summary">
      {{ count('Enabled') }} enabled · {{ count('Disabled') }} disabled · {{ count('Not configured') }} not configured
      <span>States reflect saved configuration.</span>
    </p>

    <ul class="service-strips" aria-label="Service capabilities">
      <li v-for="service in services" :key="service.id" class="service-strip">
        <div class="service-identity">
          <span class="service-icon">
            <UIcon :name="service.icon" size="30" aria-hidden="true" />
          </span>
          <div>
            <h3 class="title title--editorial service-title">{{ service.name }}</h3>
            <p class="service-description">{{ service.description }}</p>
          </div>
        </div>

        <div v-if="service.saved.length" class="service-settings">
          <div class="service-menus">
            <UIcon name="i-lucide-book-open" size="22" aria-hidden="true" />
            <div>
              <p>{{ service.menuCount }} linked {{ service.menuCount === 1 ? 'Menu' : 'Menus' }}</p>
              <p v-if="service.menuNames.length" class="service-menu-names">{{ service.menuNames.join(', ') }}</p>
            </div>
          </div>
          <div v-if="service.saved.some(setup => setup.interactions.length)" class="service-interactions">
            <p class="service-interactions-label">Saved interactions</p>
            <ul aria-label="Saved interactions">
              <template v-for="setup in service.saved" :key="setup.id">
                <li v-for="(interaction, index) in setup.interactions" :key="index">
                  {{ serviceInteractionLabel(interaction.type) }}
                  <UBadge
                    :class="{ 'service-enabled': interaction.enabled }"
                    :color="interaction.enabled ? 'success' : 'neutral'"
                    class="service-badge"
                    variant="soft"
                  >
                    {{ interaction.enabled ? 'Enabled' : 'Disabled' }}
                  </UBadge>
                </li>
              </template>
            </ul>
          </div>
        </div>

        <div v-if="service.status" class="service-status">
          <UBadge
            :class="{ 'service-enabled': service.status === 'Enabled' }"
            :color="service.status === 'Enabled' ? 'success' : 'neutral'"
            :variant="service.status === 'Not configured' ? 'outline' : 'soft'"
            class="service-badge"
          >
            {{ service.status }}
          </UBadge>
        </div>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import { serviceCatalogue, serviceInteractionLabel, type ServiceCollection } from '../shared/catalogue'

const props = defineProps<{ collection?: ServiceCollection; error?: boolean }>()
const services = computed(() => serviceCatalogue(props.collection))

function count(status: 'Enabled' | 'Disabled' | 'Not configured') {
  return services.value.filter(service => service.status === status).length
}
</script>

<style scoped>
.service-catalogue {
  container-type: inline-size;
  max-inline-size: 70rem;
  margin-inline: auto;
  padding: .375rem .25rem 2rem;
}

.service-catalogue-header {
  padding-block-end: 1rem;
  border-block-end: 1px solid var(--ui-border);
}

.service-catalogue-title {
  color: var(--ui-text-highlighted);
  font-size: clamp(2.5rem, 4.4cqi, 3.125rem);
}

.service-catalogue-context {
  margin-block-start: .55rem;
  color: var(--ui-text-muted);
  font-size: .875rem;
}

.service-catalogue-summary {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: .25rem 1rem;
  margin-block: .625rem 0;
  color: var(--ui-text-toned);
  font-size: .875rem;
}

.service-catalogue-summary span { color: var(--ui-text-muted); font-size: .75rem; }

.service-strips {
  display: grid;
  gap: .5rem;
  margin-block-start: 1.125rem;
}

.service-strip {
  display: grid;
  grid-template: 'identity status' auto 'settings settings' auto / minmax(0, 1fr) auto;
  align-items: center;
  min-block-size: 4.2rem;
  padding: .375rem .625rem;
  border: 1px solid var(--ui-border);
  border-radius: calc(var(--ui-radius) * 2);
  background: color-mix(in oklab, var(--ui-bg-muted) 35%, var(--ui-bg));
}

.service-identity {
  grid-area: identity;
  display: flex;
  align-items: center;
  gap: clamp(.5rem, 1.45cqi, 1.25rem);
  min-inline-size: 0;
}

.service-icon {
  display: grid;
  flex: none;
  place-items: center;
  inline-size: clamp(2.5rem, 5.8cqi, 4rem);
  block-size: 3.3rem;
  border-radius: calc(var(--ui-radius) * 2);
  background: color-mix(in oklab, var(--ui-primary) 14%, var(--ui-bg));
  color: color-mix(in oklab, var(--ui-primary) 75%, var(--ui-text));
}

.service-title {
  color: var(--ui-text-highlighted);
  font-size: clamp(1.25rem, 2.15cqi, 1.5rem);
}

.service-description, .service-menu-names {
  margin-block-start: .125rem;
  color: var(--ui-text-toned);
  font-size: .8125rem;
  line-height: 1.4;
}

.service-settings {
  grid-area: settings;
  display: grid;
  gap: .625rem;
  margin-block-start: .625rem;
  padding-block: .625rem .25rem;
  border-block-start: 1px solid var(--ui-border);
  font-size: .875rem;
}

.service-menus {
  display: flex;
  align-items: flex-start;
  gap: .625rem;
}

.service-menus > :first-child {
  flex: none;
  color: color-mix(in oklab, var(--ui-primary) 75%, var(--ui-text));
}

.service-interactions-label { color: var(--ui-text-muted); }
.service-interactions ul { display: grid; gap: .2rem; margin-block-start: .2rem; }
.service-interactions li { display: flex; flex-wrap: wrap; align-items: center; gap: .375rem; }

.service-status {
  grid-area: status;
  display: grid;
  justify-items: end;
  padding-inline-start: .375rem;
}

.service-badge { border-radius: 999px; white-space: nowrap; }
.service-enabled { color: light-dark(var(--ui-color-success-800), var(--ui-color-success-300)); }

@container (min-width: 51rem) {
  .service-strip {
    grid-template: 'identity settings status' auto / minmax(0, 37fr) minmax(0, 47fr) minmax(8.5rem, 16fr);
    padding-inline: 1rem;
  }

  .service-settings {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr);
    align-items: center;
    margin: 0;
    padding: 0;
    border: 0;
  }

  .service-menus, .service-interactions, .service-status {
    padding-inline: clamp(.75rem, 2.2cqi, 1.625rem);
    border-inline-start: 1px solid var(--ui-border);
  }

  .service-status { padding-block: .6rem; padding-inline-end: .5rem; }
}
</style>
