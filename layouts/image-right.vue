<script setup lang="ts">
defineProps<{
  image?: string
}>()
</script>

<template>
  <div class="slidev-layout image-right">
    <div class="content">
      <slot />
    </div>
    <div class="image-container">
      <div
        v-if="image"
        class="image"
        :style="{ backgroundImage: `url('${image}')` }"
      />
      <slot v-else name="image" />
    </div>
  </div>
</template>

<style scoped>
.image-right {
  display: grid;
  grid-template-columns: 1fr 1fr;
  height: 100%;
  overflow: hidden;
}

.content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 3rem;
  padding-right: 2rem;
}

.content :deep(h1) {
  margin-bottom: 1.5rem;
}

.image-container {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  overflow: hidden;
}

.image {
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  border-radius: 12px;
  border: 1px solid rgba(0, 255, 157, 0.15);
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.3);
}

/* Glow effect behind image */
.image-container::before {
  content: '';
  position: absolute;
  width: 80%;
  height: 80%;
  background: radial-gradient(
    ellipse at center,
    rgba(0, 255, 157, 0.1) 0%,
    transparent 70%
  );
  z-index: -1;
}
</style>
