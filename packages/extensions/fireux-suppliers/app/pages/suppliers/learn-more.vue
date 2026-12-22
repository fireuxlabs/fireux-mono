<!-- packages/extensions/fireux-suppliers/app/pages/suppliers/learn-more.vue -->
<template>
  <UPage>
    <UPageHeader
      title="Misebox for suppliers"
      description="Keep one Supplier identity and work from the catalogue, item and ingredient records it owns."
    />

    <UPageBody class="pagebody">
      <p>
        A Supplier Workspace is the working home for a supplier in Bringli. The
        Supplier owns its identity and the records that describe what it can
        supply. Apps and marketplaces can later publish selected Supplier
        records without copying that authority.
      </p>

      <div>
        <h2 class="fx-type-section-title">
          With a supplier workspace you can:
        </h2>
        <ul class="fx-list-stack">
          <li>Maintain one public Supplier identity.</li>
          <li>Work with Supplier items, catalogues and linked ingredients.</li>
          <li>
            Keep marketplace publication separate from Supplier ownership.
          </li>
        </ul>
      </div>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import { useHead } from '#imports'

useHead({ title: 'Supplier · Learn More' })
</script>
