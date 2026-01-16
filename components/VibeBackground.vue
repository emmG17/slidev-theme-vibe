<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

interface Particle {
  id: number
  x: number
  y: number
  size: number
  opacity: number
  speed: number
}

const canvas = ref<HTMLCanvasElement | null>(null)
let animationId: number
let particles: Particle[] = []
let gridOffset = 0

const PARTICLE_COUNT = 30
const GRID_SIZE = 60
const GRID_SPEED = 0.15

function createParticles(width: number, height: number) {
  particles = []
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      id: i,
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 3 + 1,
      opacity: Math.random() * 0.5 + 0.1,
      speed: Math.random() * 0.3 + 0.1,
    })
  }
}

function drawGrid(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.strokeStyle = 'rgba(0, 255, 157, 0.06)'
  ctx.lineWidth = 1

  // Vertical lines
  for (let x = (gridOffset % GRID_SIZE); x < width; x += GRID_SIZE) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, height)
    ctx.stroke()
  }

  // Horizontal lines
  for (let y = (gridOffset % GRID_SIZE); y < height; y += GRID_SIZE) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(width, y)
    ctx.stroke()
  }
}

function drawParticles(ctx: CanvasRenderingContext2D, width: number, height: number) {
  particles.forEach((particle) => {
    // Draw glow
    const gradient = ctx.createRadialGradient(
      particle.x, particle.y, 0,
      particle.x, particle.y, particle.size * 4
    )
    gradient.addColorStop(0, `rgba(0, 255, 157, ${particle.opacity})`)
    gradient.addColorStop(1, 'rgba(0, 255, 157, 0)')

    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(particle.x, particle.y, particle.size * 4, 0, Math.PI * 2)
    ctx.fill()

    // Draw core
    ctx.fillStyle = `rgba(0, 255, 157, ${particle.opacity + 0.3})`
    ctx.beginPath()
    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
    ctx.fill()

    // Update particle position (floating upward)
    particle.y -= particle.speed
    particle.x += Math.sin(particle.y * 0.01) * 0.3

    // Reset particle if it goes off screen
    if (particle.y < -10) {
      particle.y = height + 10
      particle.x = Math.random() * width
    }
    if (particle.x < -10) particle.x = width + 10
    if (particle.x > width + 10) particle.x = -10
  })
}

function animate() {
  const cvs = canvas.value
  if (!cvs) return

  const ctx = cvs.getContext('2d')
  if (!ctx) return

  const width = cvs.width
  const height = cvs.height

  // Clear canvas
  ctx.fillStyle = '#121417'
  ctx.fillRect(0, 0, width, height)

  // Draw animated grid
  drawGrid(ctx, width, height)
  gridOffset += GRID_SPEED

  // Draw particles
  drawParticles(ctx, width, height)

  // Draw subtle vignette
  const vignette = ctx.createRadialGradient(
    width / 2, height / 2, 0,
    width / 2, height / 2, Math.max(width, height) * 0.7
  )
  vignette.addColorStop(0, 'rgba(18, 20, 23, 0)')
  vignette.addColorStop(1, 'rgba(18, 20, 23, 0.6)')
  ctx.fillStyle = vignette
  ctx.fillRect(0, 0, width, height)

  animationId = requestAnimationFrame(animate)
}

function handleResize() {
  const cvs = canvas.value
  if (!cvs) return

  const parent = cvs.parentElement
  if (!parent) return

  cvs.width = parent.clientWidth
  cvs.height = parent.clientHeight
  createParticles(cvs.width, cvs.height)
}

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize)
  animate()
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
})
</script>

<template>
  <canvas
    ref="canvas"
    class="vibe-background"
  />
</template>

<style scoped>
.vibe-background {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}
</style>
