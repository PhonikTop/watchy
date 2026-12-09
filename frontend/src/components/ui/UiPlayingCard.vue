<script setup lang="ts">
withDefaults(defineProps<{
  value: string
  selected?: boolean
  glow?: string
  label?: string
  fan?: boolean
  disabled?: boolean
}>(), { glow: '#bca0e5' })
defineEmits<{ select: [] }>()
</script>

<template>
  <button
    class="vote-card relative isolate grid place-items-center w-full min-w-0"
    :class="{ 'fan-card': fan }"
    type="button"
    :data-value="value"
    :aria-label="label ?? value"
    :aria-pressed="!!selected"
    :disabled="disabled"
    :style="{ '--card-glow': glow }"
    @click="$emit('select')"
  >
    <span class="card-face">
      <span class="card-corner" aria-hidden="true">{{ value }}</span>
      <span class="card-number text-center">{{ value }}</span>
    </span>
  </button>
</template>

<style scoped>
.vote-card {
  aspect-ratio: 130 / 184;
  container-type: inline-size;
  max-width: none;
  padding: 0;
  background: none;
  border: 0;
  border-radius: 0;
  isolation: isolate;
  color: #302115;
  filter: drop-shadow(0 4px 4px #0008);
  transition: transform .2s, filter .2s;
}

.vote-card:disabled { opacity: .55; }

.card-face { display: contents; }
.card-corner { display: none; }

.card-number {
  font: 700 55cqw/1 var(--serif);
  font-variant-numeric: tabular-nums;
  letter-spacing: -.04em;
  text-shadow: 0 1px #f3d5a7;
}

.vote-card[aria-pressed="true"] {
  transform: translateY(-3px);
  animation: card-glow 2.8s ease-in-out infinite alternate;
  filter: drop-shadow(0 0 7px var(--card-glow));
}

@media (hover: hover) and (pointer: fine) {
  .vote-card:hover:where(:not(:disabled)) {
    transform: translateY(-4px);
    filter: drop-shadow(0 0 7px var(--card-glow));
  }
}

@media (prefers-reduced-motion: reduce) {
  .vote-card, .vote-card:hover, .vote-card[aria-pressed="true"] {
    transform: none;
  }
}
.vote-card::before, .vote-card::after { content: ''; position: absolute; inset: 0; pointer-events: none; clip-path: polygon(6% 0,94% 0,100% 4%,100% 96%,94% 100%,6% 100%,0 96%,0 4%); }
.vote-card::before { z-index: -1; background: url('../../assets/card-straight.webp') center/100% 100% no-repeat; }
.vote-card::after { background: linear-gradient(155deg,#fff3d120,transparent 45%,#5c2a1514); }
.vote-card[aria-pressed="true"]::after { background: linear-gradient(155deg,#ffeac333,transparent 50%,#b254df18); }
.vote-card:focus-visible { outline: 2px solid #edbcff; outline-offset: 4px; }
/* Desktop keeps the original card geometry and effects. In the compact layout the button
   remains a full-height hit target while only its face is rotated or raised. */
@media (max-width: 1024px), (max-width: 1366px) and (hover: none) and (pointer: coarse) {
  .vote-card:where(.fan-card),
  .vote-card:where(.fan-card):hover,
  .vote-card:where(.fan-card)[aria-pressed="true"] {
    display: block;
    height: 100%;
    aspect-ratio: auto;
    padding: 0;
    container-type: normal;
    isolation: auto;
    background: none;
    transform: none;
    filter: none;
    animation: none;
    outline: none;
    touch-action: manipulation;
  }

  .vote-card:where(.fan-card)::before, .vote-card:where(.fan-card)::after { display: none; }

  :where(.fan-card) .card-face {
    position: absolute;
    top: calc(var(--hand-top) + var(--fan-drop));
    left: 0;
    z-index: var(--fan-order);
    display: grid;
    place-items: center;
    width: var(--hand-card-width);
    aspect-ratio: 130 / 184;
    container-type: inline-size;
    isolation: isolate;
    padding: 0;
    transform-origin: 50% 90%;
    transform: rotate(var(--fan-angle));
    filter: drop-shadow(0 3px 3px #000a);
    transition: transform .2s ease, filter .2s ease;
    pointer-events: none;
  }

  :where(.fan-card) .card-face::before, :where(.fan-card) .card-face::after {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    clip-path: polygon(6% 0,94% 0,100% 4%,100% 96%,94% 100%,6% 100%,0 96%,0 4%);
  }
  :where(.fan-card) .card-face::before {
    z-index: -1;
    background: url('../../assets/card-straight.webp') center / 100% 100% no-repeat;
  }
  :where(.fan-card) .card-face::after { background: linear-gradient(155deg,#fff3d120,transparent 45%,#5c2a1514); }

  :where(.fan-card) .card-number { font-size: 48cqw; }

  /* Do not leave fragments of large numerals visible between overlapped cards.
     The full face is revealed on selection; the corner always identifies it. */
  .vote-card:where(.fan-card):not(:last-child):not([aria-pressed="true"]) .card-number {
    visibility: hidden;
  }

  @container hand (min-width: 650px) {
    .vote-card:where(.fan-card):not(:last-child):not([aria-pressed="true"]) .card-number {
      visibility: visible;
      font-size: 35cqw;
    }
  }

  .vote-card:where(.fan-card)[aria-pressed="true"] .card-face {
    pointer-events: auto;
    z-index: 20;
    transform: translateY(calc(-1 * var(--hand-lift) - var(--fan-drop)));
    filter: drop-shadow(0 0 7px var(--card-glow));
    animation: card-glow 2.8s ease-in-out infinite alternate;
  }
  .vote-card:where(.fan-card)[aria-pressed="true"] .card-face::after {
    background: linear-gradient(155deg,#ffeac333,transparent 50%,#b254df18);
  }
  .vote-card:where(.fan-card):focus-visible .card-face {
    outline: 2px solid #edbcff;
    outline-offset: 2px;
  }
  .vote-card:where(.fan-card):not([aria-pressed="true"]):focus-visible .card-face {
    z-index: var(--fan-order);
  }
  :where(.fan-card) .card-corner {
    position: absolute;
    top: 10%;
    left: 16%;
    z-index: 1;
    display: block;
    pointer-events: auto;
    font: 700 clamp(12px, 21cqw, 23px)/1 var(--serif);
    letter-spacing: -.06em;
    font-variant-numeric: tabular-nums;
    text-shadow: 0 1px #f3d5a7;
  }
  @media (prefers-reduced-motion: reduce) {
    :where(.fan-card) .card-face { transition: none; }
  }
}
</style>
