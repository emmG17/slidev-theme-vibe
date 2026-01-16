import { defineUnoSetup } from '@slidev/types'

export default defineUnoSetup(() => ({
  theme: {
    extend: {
      colors: {
        // Core theme colors
        'vibe-primary': '#121417',
        'vibe-secondary': '#1E2227',
        'vibe-accent': '#00FF9D',
        'vibe-subtle': '#1B3B32',
        'vibe-text': '#FFFFFF',
        'vibe-text-secondary': '#E0E0E0',
        'vibe-text-muted': '#8A8F98',
      },
    },
  },
  shortcuts: {
    // Glassmorphism utilities
    'glass': 'bg-[rgba(30,34,39,0.6)] backdrop-blur-[10px] border border-[rgba(0,255,157,0.15)] rounded-xl',
    'glass-card': 'glass p-6 transition-all duration-250 hover:border-[rgba(0,255,157,0.3)] hover:shadow-[0_0_10px_rgba(0,255,157,0.3)]',

    // Button styles
    'btn-ghost': 'bg-transparent border border-[rgba(0,255,157,0.15)] text-[#E0E0E0] px-4 py-2 rounded-md cursor-pointer transition-all duration-250 hover:border-[#00FF9D] hover:text-[#00FF9D] hover:shadow-[0_0_10px_rgba(0,255,157,0.3)]',
    'btn-primary': 'bg-[#00FF9D] text-[#121417] font-semibold px-4 py-2 rounded-md cursor-pointer transition-all duration-250 hover:shadow-[0_0_20px_rgba(0,255,157,0.4)]',

    // Layout utilities
    'slide-center': 'flex items-center justify-center h-full',
    'slide-padding': 'p-12',
  },
  rules: [
    // Glow shadows
    ['shadow-glow-sm', { 'box-shadow': '0 0 10px rgba(0, 255, 157, 0.3)' }],
    ['shadow-glow-md', { 'box-shadow': '0 0 20px rgba(0, 255, 157, 0.4)' }],
    ['shadow-glow-lg', { 'box-shadow': '0 0 40px rgba(0, 255, 157, 0.5)' }],

    // Text shadow for glow effect
    ['text-glow-sm', { 'text-shadow': '0 0 10px rgba(0, 255, 157, 0.3)' }],
    ['text-glow-md', { 'text-shadow': '0 0 20px rgba(0, 255, 157, 0.4)' }],
    ['text-glow-lg', { 'text-shadow': '0 0 40px rgba(0, 255, 157, 0.5)' }],
  ],
}))
