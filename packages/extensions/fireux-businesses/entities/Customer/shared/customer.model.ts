 // packages/extensions/fireux-businesses/entities/Customer/shared/customer.model.ts
export type Customer = {
  name: string
  email?: string
  phone?: string
}

export type CustomerCreate = Customer
export type CustomerRead = Customer & { id: string }
export type CustomerUpdate = Partial<Customer>
