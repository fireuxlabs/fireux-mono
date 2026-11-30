export type Item = {
  id: string
  name: string
  description?: string
  image?: string
  /** Amount in major currency units when currency_code is known. */
  price?: number
  currency_code?: string
}
