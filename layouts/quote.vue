<template>
  <div class="slidev-layout quote">
    <div class="quote-content">
      <div class="quote-mark">"</div>
      <slot />
    </div>
  </div>
</template>

<style scoped>
.quote {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 3rem;
  position: relative;
}

.quote-content {
  position: relative;
  max-width: 70%;
  padding: 2rem 3rem;
  background: rgba(30, 34, 39, 0.6);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 255, 157, 0.15);
  border-radius: 12px;
  border-left: 3px solid #00FF9D;
}

.quote-mark {
  position: absolute;
  top: -1.5rem;
  left: 1.5rem;
  font-size: 6rem;
  font-family: Georgia, serif;
  color: #1B3B32;
  line-height: 1;
  pointer-events: none;
}

.quote-content :deep(p) {
  font-size: 1.5rem;
  font-style: italic;
  color: #E0E0E0;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.quote-content :deep(p:last-of-type) {
  margin-bottom: 0;
}

/* Author attribution */
.quote-content :deep(p:last-child:not(:first-child)) {
  font-size: 1rem;
  font-style: normal;
  color: #00FF9D;
  text-align: right;
  margin-top: 1.5rem;
}

.quote-content :deep(p:last-child:not(:first-child))::before {
  content: '— ';
}
</style>
