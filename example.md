---
theme: ./
title: Vibe Theme
info: |
  ## Vibe - A Premium Dark Slidev Theme
  Glassmorphism, neon accents, and sophisticated aesthetics
---

# Vibe

A premium dark-mode theme for Slidev

<div class="pt-8">
  <span class="px-4 py-2 rounded-lg cursor-pointer inline-flex items-center gap-2 bg-[#1E2227] border border-[rgba(0,255,157,0.2)] hover:border-[#00FF9D] hover:shadow-[0_0_20px_rgba(0,255,157,0.3)] transition-all">
    Press Space to begin <div class="i-carbon:arrow-right"/>
  </span>
</div>

---
layout: section
---

# Design Philosophy

Premium, high-tech aesthetics inspired by SpaceX cockpit UIs

---

# Typography & Colors

The theme uses carefully selected design tokens for a cohesive look.

<div class="grid grid-cols-2 gap-8 mt-8">
<div>

## Color Palette

- **Primary Dark:** `#121417`
- **Secondary Dark:** `#1E2227`
- **Accent Green:** `#00FF9D`
- **Subtle Green:** `#1B3B32`

</div>
<div>

## Typography

- **Headers:** Space Grotesk
- **Body:** Light gray (#E0E0E0)
- **Monospace:** JetBrains Mono

</div>
</div>

---
layout: two-cols
---

# Two Column Layout

This layout features a **gradient divider** line between columns.

- Perfect for comparisons
- Side-by-side content
- Before/after scenarios

The divider fades from transparent to green and back.

::right::

## Right Column

<div class="glass-card mt-4">

### Glassmorphism Card

This card uses frosted glass effects with:
- 60% opacity background
- 10px backdrop blur
- Semi-transparent green border

</div>

---

# Code Highlighting

Syntax highlighting with green accents on the `vitesse-dark` base theme.

```typescript {all|2-4|6-10|all}
interface VibeConfig {
  primary: string      // #121417
  accent: string       // #00FF9D
  glassmorphism: boolean
}

function createTheme(config: VibeConfig) {
  return {
    ...config,
    fonts: ['Space Grotesk', 'JetBrains Mono'],
  }
}
```

<div class="mt-4 text-sm opacity-70">
Click to step through highlighted lines
</div>

---

# Lists & Bullet Points

Custom styled lists with glowing green squares.

<div class="grid grid-cols-2 gap-8">
<div>

## Unordered Lists

- First level bullets are glowing squares
- They emit a subtle neon glow
  + Nested items use plus signs
  + Also with glow effect
- Back to first level

</div>
<div>

## Ordered Lists

1. Numbers are accent colored
2. With subtle glow effect
3. Clean and minimal
4. Easy to read

</div>
</div>

---
layout: quote
---

Think: SpaceX Cockpit UI, high-end EV dashboards, Minimalist Cyberpunk, and Carbon-fiber textures.

Design Inspiration

---

# Tables

Tables use glassmorphism styling with hover effects.

| Feature | Status | Description |
|---------|--------|-------------|
| Glassmorphism | Done | Frosted glass cards and overlays |
| Glow Effects | Done | Subtle outer glows on interactive elements |
| Custom Bullets | Done | Glowing green squares and plus signs |
| Code Theme | Done | Green-accented syntax highlighting |
| Animations | Done | Fade-in and float effects |

---
layout: image-right
image: https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800
---

# Image Layout

The image-right layout places content alongside visuals.

- Perfect for feature showcases
- Product demonstrations
- Visual storytelling

<div class="mt-8">

**Glow effect** behind images adds depth and atmosphere.

</div>

---

# Interactive Elements

<div class="grid grid-cols-3 gap-6 mt-8">

<div class="glass-card text-center">
  <div class="text-4xl mb-4 text-[#00FF9D]">01</div>
  <h3 class="text-lg font-semibold mb-2">Ghost Buttons</h3>
  <p class="text-sm opacity-70">Appear on hover with glow</p>
</div>

<div class="glass-card text-center">
  <div class="text-4xl mb-4 text-[#00FF9D]">02</div>
  <h3 class="text-lg font-semibold mb-2">Progress Bar</h3>
  <p class="text-sm opacity-70">2px neon green at bottom</p>
</div>

<div class="glass-card text-center">
  <div class="text-4xl mb-4 text-[#00FF9D]">03</div>
  <h3 class="text-lg font-semibold mb-2">Navigation</h3>
  <p class="text-sm opacity-70">Minimalist hover arrows</p>
</div>

</div>

---

# Keyboard Shortcuts

Quick reference for presentation navigation.

| Keys | Action |
|------|--------|
| <kbd>Space</kbd> / <kbd>Tab</kbd> / <kbd>Right</kbd> | Next animation or slide |
| <kbd>Left</kbd> / <kbd>Shift</kbd>+<kbd>Space</kbd> | Previous animation or slide |
| <kbd>Up</kbd> | Previous slide |
| <kbd>Down</kbd> | Next slide |
| <kbd>O</kbd> | Toggle overview |
| <kbd>D</kbd> | Toggle dark mode |

---
layout: intro
---

# Thank You

Start building beautiful presentations with **Vibe**

<div class="mt-8 flex justify-center gap-4">
  <a href="https://github.com" class="btn-ghost px-6 py-3 rounded-lg border border-[rgba(0,255,157,0.3)] hover:border-[#00FF9D] transition-all">
    GitHub
  </a>
  <a href="https://sli.dev" class="px-6 py-3 rounded-lg bg-[#00FF9D] text-[#121417] font-semibold hover:shadow-[0_0_30px_rgba(0,255,157,0.5)] transition-all">
    Slidev Docs
  </a>
</div>
