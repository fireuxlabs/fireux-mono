// projects/slap/interlaken-bike-tours/app/app.config.ts
export default defineAppConfig({
  app: { name: 'Interlaken Bike Tours' },
  theme: {
    palette: {
      canvas: '#f5f5f1',
      surface: '#e9eceb',
      canvas_inverted: '#07162d',
      text: '#101d31',
      text_muted: '#687382',
      ink: '#07162d',
      accent: '#10d4dd',
      accent_contrast: '#07162d',
    },
  },
  ui: { colors: { primary: 'cyan', neutral: 'slate' } },
  navigation: {
    overrides: {
      blog: { menus: ['default', 'landing'] },
      products: { menus: ['default', 'landing'] },
    },
  },
})
