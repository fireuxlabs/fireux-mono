// projects/fireux/fireux-app/app/plugins/project-tasks.ts
import type { TaskParent, TaskRead } from 'fireux-tasks/model'
import { isActiveEnquiry } from 'fireux-businesses/entities/Enquiry/shared/enquiry.model'

export default defineNuxtPlugin(({ vueApp }) => {
  vueApp.provide('taskDestination', (task: TaskRead) => {
    if (task.customer_id) return { label: 'Open linked customer', to: '/workspace/customers/' + encodeURIComponent(task.customer_id) }
    if (task.enquiry_id) return { label: 'Open linked enquiry', to: '/workspace/enquiries/' + encodeURIComponent(task.enquiry_id) }
  })

  vueApp.provide('taskLinks', ({ type, id }: TaskParent, task?: TaskRead) => {
    if (type !== 'project') return
    const selected = ref(task?.enquiry_id ? 'enquiry:' + task.enquiry_id : task?.customer_id ? 'customer:' + task.customer_id : 'none')
    const fields = computed(() => ({
      ...(selected.value.startsWith('customer:') && { customer_id: selected.value.slice('customer:'.length) }),
      ...(selected.value.startsWith('enquiry:') && { enquiry_id: selected.value.slice('enquiry:'.length) }),
    }))
    const parent = { type: 'project', id } as const
    const { data: customers, error: customerError } = useCustomer(parent).read()
    const { data: enquiries, error: enquiryError } = useEnquiry(parent).read()
    const items = computed(() => {
      const names = new Map(customers.value?.map(customer => [customer.id, customer.name]))
      return [
        { label: 'No link', value: 'none' },
        ...(customers.value ?? []).map(c => ({ label: 'Customer · ' + c.name, value: 'customer:' + c.id })),
        ...(enquiries.value ?? []).map(e => ({
          label: ['Enquiry', e.subject, names.get(e.customer_id)].filter(Boolean).join(' · '), value: 'enquiry:' + e.id,
        })),
      ]
    })
    return {
      selected, fields, items, ready: computed(() => !!customers.value && !!enquiries.value),
      error: computed(() => !!customerError.value || !!enquiryError.value),
    }
  })

  vueApp.provide('calendarEntries', ({ type, id }: TaskParent) => {
    if (type !== 'project') return
    const { data, error, refresh } = useEnquiry({ type: 'project', id }).read()
    const entries = computed(() => data.value?.flatMap(enquiry => enquiry.follow_up_on ? [{
      date: enquiry.follow_up_on, title: enquiry.subject, description: 'Follow-up · ' + enquiry.stage,
      icon: 'i-lucide-inbox', to: '/workspace/enquiries/' + encodeURIComponent(enquiry.id),
      active: isActiveEnquiry(enquiry.stage),
    }] : []))
    return { description: 'Task deadlines and enquiry follow-ups', data: entries, error, refresh }
  })
})
