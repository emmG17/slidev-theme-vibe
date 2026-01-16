<template>
  <div class="slidev-layout center">
    <div class="center-content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.center {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 3rem;
}

.center-content {
  text-align: center;
  max-width: 80%;
}

.center-content :deep(h1) {
  margin-bottom: 1rem;
}

.center-content :deep(p) {
  font-size: 1.25rem;
}

.center-content :deep(a) {
  display: inline-block;
  margin: 0 0.5rem;
}
</style>
