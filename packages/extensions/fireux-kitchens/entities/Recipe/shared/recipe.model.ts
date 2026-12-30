// packages/extensions/fireux-kitchens/entities/Recipe/shared/recipe.model.ts
export type RecipeRead = {
  id: string
  name: string
  description: string
  output_preparation_id?: string
  yield?: Recipe['yield']
  inputs: RecipeInput[]
  method: string[]
  source?: Recipe['source']
}

export type Recipe = {
  name: string
  description: string
  output_preparation_id?: string
  yield?: { quantity: number; unit: string }
  inputs: RecipeInput[]
  method: string[]
  source?: { title: string; url: string }
  created?: { at: { seconds: number; nanoseconds: number }; by?: string; app_id?: string }
  updated?: { at: { seconds: number; nanoseconds: number }; by?: string }
}

export type RecipeCreate = {
  name: string
  description?: string
  output_preparation_id?: string
  yield?: Recipe['yield']
  inputs?: RecipeInput[]
  method?: string[]
  source?: Recipe['source']
}

export type RecipeUpdate = {
  name?: string
  description?: string
  output_preparation_id?: string | null
  yield?: Recipe['yield'] | null
  inputs?: RecipeInput[]
  method?: string[]
  source?: Recipe['source'] | null
}

export type RecipeInput = {
  kind: 'ingredient' | 'preparation'
  reference_id: string
  quantity: number
  unit: string
  note?: string
}
