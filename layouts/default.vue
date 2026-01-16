<template>
  <div class="slidev-layout default">
    <slot />
  </div>
</template>

<style scoped>
.default {
  display: flex;
  flex-direction: column;
  padding: 3rem;
  height: 100%;
}

.default :deep(h1) {
  margin-bottom: 1.5rem;
}

.default :deep(h2) {
  margin-top: 1.5rem;
  margin-bottom: 1rem;
}

.default :deep(> *:first-child) {
  margin-top: 0;
}
</style>
