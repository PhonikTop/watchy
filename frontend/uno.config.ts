import { defineConfig, presetWind3 } from 'unocss'

export default defineConfig({
  // Utilities only: typography, controls and decorative styles are owned by Vue components.
  presets: [presetWind3({ preflight: false })],
  theme: {
    colors: {
      gold: 'var(--gold)',
      ink: 'var(--ink)',
      dim: 'var(--dim)',
      edge: 'var(--edge)',
    },
  },
  shortcuts: {
    'flex-center': 'flex items-center justify-center',
    'flex-between': 'flex items-center justify-between',
  },
})
