<script setup lang="ts">
defineProps<{
  glow?: boolean
  hover?: boolean
}>()
</script>

<template>
  <div
    class="glass-card"
    :class="{
      'glass-card--glow': glow,
      'glass-card--hover': hover !== false
    }"
  >
    <slot />
  </div>
</template>

<style scoped>
.glass-card {
  background: rgba(30, 34, 39, 0.6);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 255, 157, 0.15);
  border-radius: 12px;
  padding: 1.5rem;
  transition: all 250ms ease;
}

.glass-card--hover:hover {
  border-color: rgba(0, 255, 157, 0.3);
  box-shadow: 0 0 20px rgba(0, 255, 157, 0.2);
}

.glass-card--glow {
  box-shadow: 0 0 20px rgba(0, 255, 157, 0.3);
}
</style>
