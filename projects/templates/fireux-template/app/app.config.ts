// projects/templates/fireux-template/app/app.config.ts
import { metaContent } from './meta'

export default defineAppConfig({
  app: { name: metaContent.app.name },
  theme: {
    palette: {
      canvas: '#0f172a',
      surface: '#1e293b',
      canvas_inverted: '#f8fafc',
      text: '#f8fafc',
      text_muted: '#cbd5e1',
      ink: '#0f172a',
      accent: '#2563eb',
      accent_contrast: '#f8fafc',
    },
  },
  ui: {
    colors: {
      primary: 'blue',
      neutral: 'zinc',
    },
  },
})
