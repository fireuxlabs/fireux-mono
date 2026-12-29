// packages/extensions/fireux-kitchens/entities/Recipe/shared/recipe.model.ts
export type RecipeInput = {
  kind: 'ingredient' | 'preparation'
  reference_id: string
  quantity: number
  unit: string
  note?: string
}

/** Authored production instructions and expected yield, never actual stock. */
export type Recipe = {
  id: string
  name: string
  description?: string
  output_preparation_id?: string
  yield?: { quantity: number; unit: string }
  inputs: RecipeInput[]
  method: string[]
  source?: { title: string; url: string }
  created?: { at: { seconds: number; nanoseconds: number }; by?: string; app_id?: string }
  updated?: { at: { seconds: number; nanoseconds: number }; by?: string }
}

export type RecipeChanges = Partial<
  Pick<Recipe, 'name' | 'description' | 'inputs' | 'method'>
> & {
  output_preparation_id?: string | null
  yield?: Recipe['yield'] | null
  source?: Recipe['source'] | null
}

export type RecipeCreationInput = RecipeChanges & Pick<Recipe, 'name'>
