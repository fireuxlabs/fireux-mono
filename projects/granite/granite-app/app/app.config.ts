export default defineAppConfig({
  app: { name: 'Granite' },
  ui: {
    colors: { primary: 'blue', neutral: 'zinc' },
    header: { slots: { toggle: 'hidden' } },
  },
})
