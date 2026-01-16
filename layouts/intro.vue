<script setup lang="ts">
import VibeBackground from '../components/VibeBackground.vue'
</script>

<template>
  <div class="slidev-layout intro">
    <VibeBackground />
    <div class="intro-content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.intro {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100%;
  overflow: hidden;
}

.intro-content {
  position: relative;
  z-index: 1;
  text-align: center;
  max-width: 80%;
  padding: 2rem;
}

.intro-content :deep(h1) {
  font-size: 3.5rem;
  letter-spacing: 0.05em;
  margin-bottom: 1rem;
  animation: fadeInUp 0.8s ease-out;
}

.intro-content :deep(p) {
  font-size: 1.25rem;
  color: #8A8F98;
  animation: fadeInUp 0.8s ease-out 0.2s backwards;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
