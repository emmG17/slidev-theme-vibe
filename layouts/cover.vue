<script setup lang="ts">
import VibeBackground from '../components/VibeBackground.vue'
</script>

<template>
  <div class="slidev-layout cover">
    <VibeBackground />
    <div class="cover-content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.cover {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100%;
  overflow: hidden;
}

.cover-content {
  z-index: 1;
  text-align: center;
  max-width: 80%;
  padding: 2rem;
}

.cover-content :deep(h1) {
  font-size: 3.5rem;
  letter-spacing: 0.06em;
  line-height: initial !important;
  text-transform: uppercase;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #FFFFFF 0%, #00FF9D 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: fadeInUp 0.8s ease-out;
}

.cover-content :deep(p) {
  font-size: 1.5rem;
  color: #8A8F98;
  animation: fadeInUp 0.8s ease-out 0.2s backwards;
}

.cover-content :deep(h1 + p) {
  margin-top: -0.5rem;
  opacity: 0.8;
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
