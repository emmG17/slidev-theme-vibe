<template>
  <div class="slidev-layout section">
    <div class="section-content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.section {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 3rem;
  position: relative;
}

/* Subtle accent line on the left */
.section::before {
  content: '';
  position: absolute;
  left: 3rem;
  top: 30%;
  height: 40%;
  width: 3px;
  background: linear-gradient(
    to bottom,
    transparent 0%,
    #00FF9D 50%,
    transparent 100%
  );
  box-shadow: 0 0 20px rgba(0, 255, 157, 0.4);
}

.section-content {
  max-width: 70%;
  padding-left: 2rem;
}

.section-content :deep(h1) {
  font-size: 3rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  animation: slideInLeft 0.6s ease-out;
}

.section-content :deep(p) {
  font-size: 1.25rem;
  color: #8A8F98;
  margin-top: 1rem;
  animation: slideInLeft 0.6s ease-out 0.1s backwards;
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
</style>
