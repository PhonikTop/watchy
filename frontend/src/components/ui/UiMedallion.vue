<script setup lang="ts">
withDefaults(defineProps<{
  title: string
  value: string
  caption: string
  label?: string
  valueId?: string
  tone?: 'neutral' | 'magic' | 'gold'
  compactValue?: boolean
}>(), { tone: 'neutral' })
</script>

<template>
  <div class="medallion" :data-tone="tone" role="status" aria-live="polite" aria-atomic="true">
    <div class="engraving" aria-hidden="true">
      <svg viewBox="0 0 400 400" fill="none">
        <circle cx="200" cy="200" r="190" stroke="currentColor" stroke-width="1.3" />
        <circle cx="200" cy="200" r="181" stroke="currentColor" stroke-width=".7" />
        <g v-for="i in 24" :key="i" :transform="`rotate(${i * 15} 200 200)`" stroke="currentColor" stroke-width="1.2">
          <path d="M200 12V24M195 17L200 12L205 17M196 24L200 20L204 24" />
        </g>
        <g v-for="i in 4" :key="i" :transform="`rotate(${i * 90} 200 200)`" stroke="currentColor" stroke-width="1.2">
          <path d="M200 2L208 10L200 18L192 10Z" />
        </g>
      </svg>
    </div>
    <div class="medallion-art" aria-hidden="true"></div>
    <span class="sr-only">{{ label ?? `${title}: ${value} ${caption}` }}</span>
    <span class="seal-title" aria-hidden="true">{{ title }}</span>
    <div :id="valueId" class="result" :class="{ 'vote-count': compactValue, 'long-value': value.length > 4 }" :key="value" aria-hidden="true">{{ value }}</div>
    <span class="seal-caption" aria-hidden="true">{{ caption }}</span>
    <div class="seal-divider" aria-hidden="true"><span>◆</span></div>
  </div>
</template>

<style scoped>
.engraving svg { width: 100%; height: 100%; display: block; }

.medallion {
  position: relative;
  width: min(74%, 310px);
  aspect-ratio: 461 / 458;
  container-type: inline-size;
  isolation: isolate;
  text-align: center;
  filter: drop-shadow(0 9px 8px #0009);
  --seal-halo: #a68555;
  --seal-halo-soft: #a6855520;
  --seal-glint: #e8c995;
}

.engraving {
  position: absolute;
  inset: -7%;
  z-index: -2;
  color: #a47a4a;
  opacity: .73;
  filter: drop-shadow(0 1px 0 #120905);
}

.medallion-art {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: url('../../assets/ring.webp') center / 100% 100% no-repeat;
}

.seal-title, .result, .seal-caption, .seal-divider {
  position: absolute;
  left: 50%;
  translate: -50% -50%;
  white-space: nowrap;
  text-shadow: 0 2px 3px #000;
}

.seal-title {
  top: 16%;
  color: #e2bd80;
  font: 600 4.7cqw/1 var(--serif);
  letter-spacing: .13em;
  text-transform: uppercase;
}

.result {
  top: 47%;
  font: 500 32cqw/1 var(--serif);
  color: #f4deb3;
  text-shadow: 0 3px 4px #000, 0 0 14px var(--seal-halo-soft);
  font-variant-numeric: tabular-nums;
  letter-spacing: -.035em;
  animation: result-settle .32s ease-out both;
}

.result.vote-count { font-size: 22cqw; }
.result.long-value { font-size: 15cqw; }

.seal-caption {
  top: 67%;
  color: #dcc49d;
  font: 500 5.2cqw/1 var(--serif);
  letter-spacing: .09em;
}

.seal-divider {
  top: 75%;
  width: 33%;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 3cqw;
  color: #ac8050;
}

.seal-divider::before, .seal-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, #b88b55);
}
.seal-divider::after { transform: rotate(180deg); }

.medallion[data-tone="magic"] {
  --seal-halo: #c18ae9;
  --seal-halo-soft: #b66ee84d;
  --seal-glint: #ecd0ff;
}
.medallion[data-tone="gold"] {
  --seal-halo: #f0bf73;
  --seal-halo-soft: #e5b66e66;
  --seal-glint: #ffe0a0;
}

.medallion-art::before, .medallion-art::after {
  content: '';
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  opacity: 0;
}
.medallion-art::before { inset: 4.2%; }
.medallion-art::after {
  inset: 0;
  background: radial-gradient(circle at 50% 5%, var(--seal-glint) 0 1px, transparent 6px);
}
.medallion[data-tone="magic"] .medallion-art::before,
.medallion[data-tone="gold"] .medallion-art::before {
  opacity: .8;
  box-shadow: 0 0 2px 1px var(--seal-halo), 0 0 12px 3px var(--seal-halo-soft), inset 0 0 8px var(--seal-halo-soft);
  animation: seal-glow 3.6s ease-in-out infinite alternate;
}
.medallion[data-tone="magic"] .medallion-art::after,
.medallion[data-tone="gold"] .medallion-art::after {
  opacity: .75;
  animation: rim-travel 8s linear infinite;
}
.medallion[data-tone="gold"] .result { color: #ffe1a4; }

@media (prefers-reduced-motion: reduce) {
  .medallion-art::before, .medallion-art::after, .result { animation: none !important; }
  .medallion-art::after { opacity: 0 !important; }
}
</style>
