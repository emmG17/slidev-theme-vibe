import type { ShikiSetupReturn } from '@slidev/types'
import { defineShikiSetup } from '@slidev/types'

export default defineShikiSetup((): ShikiSetupReturn => {
  return {
    themes: {
      dark: 'vitesse-dark',
      light: 'vitesse-dark', // Force dark theme for consistency
    },
    // Transform code blocks with custom styling
    transformers: [
      {
        name: 'vibe-line-highlight',
        line(node, line) {
          // Add custom class for highlighted lines
          if (this.options.meta?.__raw?.includes(`{${line}}`)) {
            this.addClassToHast(node, 'vibe-highlighted')
          }
        },
      },
    ],
  }
})
