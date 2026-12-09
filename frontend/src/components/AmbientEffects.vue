<script setup lang="ts">
// Small, warm dust motes near the edge decorations, not on top of content.
const motes = Array.from({ length: 8 }, (_, i) => ({
  '--x': `${i % 2 ? 94 + (i % 3) : 3 + (i % 3)}%`,
  '--y': `${(i * 29 + 14) % 94}%`,
  '--size': `${i % 3 === 0 ? 2.5 : 2}px`,
  '--drift': `${(i % 2 ? -1 : 1) * (8 + (i % 4) * 3)}px`,
  '--duration': `${6 + (i % 4)}s`,
  '--delay': `${-(i * 1.7 % 7)}s`,
}))
</script>
<template>
  <div
    class="ambient-effects fixed inset-0 z-0 overflow-hidden pointer-events-none"
    aria-hidden="true"
  >
    <span v-for="(mote, i) in motes" :key="i" class="ambient-mote absolute" :style="mote"></span>
  </div>
</template>

<style scoped>
.ambient-mote {
  left: var(--x);
  top: var(--y);
  width: var(--size);
  height: var(--size);
  border-radius: 50%;
  background: #d9b47a;
  box-shadow: 0 0 4px #d8a45b80;
  animation: dust-drift var(--duration) ease-in-out var(--delay) infinite;
}

@media (max-width: 680px) {
  .ambient-mote:nth-child(n+5) {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ambient-mote {
    display: none;
    animation: none;
  }
}
</style>
