// packages/extensions/fireux-kitchens/entities/Kitchen/records/Shift/shared/shift.model.ts
export const shiftBooks = {
  team: {
    title: 'Team',
    icon: 'i-lucide-users',
    action: 'Assign shift',
    subject: 'Team member',
    detail: 'Station or duty',
    unit: '',
    states: ['Scheduled', 'On shift', 'Finished', 'Cancelled'],
    description: 'Plan station cover and hand over duties.',
  },
  bookings: {
    title: 'Bookings',
    icon: 'i-lucide-calendar-days',
    action: 'Add booking',
    subject: 'Reservation name',
    detail: 'Table or seating area',
    unit: 'Covers',
    states: ['Confirmed', 'Seated', 'Finished', 'Cancelled'],
    description: 'Track arrivals, seating and covers for service.',
  },
  prep: {
    title: 'Prep & Production',
    icon: 'i-lucide-chef-hat',
    action: 'Add prep task',
    subject: 'Dish or component',
    detail: 'Unit and station',
    unit: 'Quantity',
    states: ['To prep', 'In progress', 'Ready', 'Cancelled'],
    description: 'Set batch quantities and track what is ready for service.',
  },
  stock: {
    title: 'Stock & Purchasing',
    icon: 'i-lucide-package',
    action: 'Add purchase',
    subject: 'Ingredient or supply',
    detail: 'Unit and supplier',
    unit: 'Quantity to buy',
    states: ['To buy', 'Ordered', 'Received', 'Cancelled'],
    description: 'Build a shopping list and check off deliveries.',
  },
  safety: {
    title: 'Food Safety',
    icon: 'i-lucide-shield-check',
    action: 'Log temperature',
    subject: 'Unit or food checked',
    detail: 'Checked by',
    unit: 'Temperature (°C)',
    states: ['Follow up', 'Checked', 'Resolved', 'Voided'],
    description:
      'Record a temperature, who checked it and any corrective action.',
  },
  equipment: {
    title: 'Equipment',
    icon: 'i-lucide-utensils',
    action: 'Report issue',
    subject: 'Equipment',
    detail: 'Fault or service needed',
    unit: '',
    states: ['Reported', 'Service booked', 'Resolved', 'Cancelled'],
    description: 'Track faults through repair and record the outcome.',
  },
  finance: {
    title: 'Finance',
    icon: 'i-lucide-wallet',
    action: 'Record expense',
    subject: 'Supplier or payee',
    detail: 'Expense category',
    unit: 'Amount',
    states: ['Due', 'Paid', 'Voided'],
    description: 'Record expenses and reconcile paid and outstanding amounts.',
  },
}

export type ShiftBook = keyof typeof shiftBooks

export type ShiftEntry = {
  id: string
  book: ShiftBook
  date: string
  time: string
  subject: string
  detail: string
  quantity: string
  state: string
  notes: string
  revision: number
}
