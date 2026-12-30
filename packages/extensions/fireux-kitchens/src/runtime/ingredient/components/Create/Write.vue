<!-- packages/extensions/fireux-kitchens/src/runtime/ingredient/components/Create/Write.vue -->
<template>
  <div>
    <UFormField label="Name" required>
      <UInput
        v-model="form.name"
        placeholder="e.g. Olive oil"
        icon="i-lucide-package"
      />
    </UFormField>

    <div>
      <UFormField label="Category" required>
        <USelect v-model="form.category" :items="INGREDIENT_CATEGORY_OPTIONS" />
      </UFormField>
    </div>

    <UFormField label="Aliases" hint="Synonyms only—not translations">
      <UInput v-model="form.aliases" placeholder="e.g. Rucola, Arugula" />
    </UFormField>
  </div>
</template>

<script setup lang="ts">
import type { IngredientCreateForm } from '../../models/ingredient-create-form'
import { INGREDIENT_CATEGORY_OPTIONS } from '../../../../../entities/Ingredient/shared/ingredient-taxonomy'

const form = defineModel<IngredientCreateForm>('form', { required: true })
</script>
