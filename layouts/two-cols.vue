<template>
  <div class="slidev-layout two-cols">
    <div class="col-left">
      <slot />
    </div>
    <div class="col-right">
      <slot name="right" />
    </div>
  </div>
</template>

<style scoped>
.two-cols {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  padding: 3rem;
  height: 100%;
  position: relative;
}

/* Gradient divider line */
.two-cols::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 15%;
  height: 70%;
  width: 1px;
  background: linear-gradient(
    to bottom,
    transparent 0%,
    #00FF9D 30%,
    #00FF9D 70%,
    transparent 100%
  );
  opacity: 0.4;
  transform: translateX(-50%);
}

.col-left,
.col-right {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.col-left :deep(h1),
.col-right :deep(h1) {
  margin-bottom: 1rem;
}
</style>
