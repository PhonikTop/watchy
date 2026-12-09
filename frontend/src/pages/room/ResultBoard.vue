<script setup lang="ts">
import { UiMedallion, UiPanel } from '../../components/ui'
import { computed } from 'vue'
import type { RoundPhase, RoundResult } from '../../domain/round'

const props = defineProps<{
  result: RoundResult
  phase: RoundPhase
  readyCount: number
  participantCount: number
}>()

const displayValue = computed(() => {
  if (props.phase === 'active') return `${props.readyCount}/${props.participantCount}`
  return props.phase === 'completed' ? String(props.result) : '—'
})

const accessibleLabel = computed(() => {
  if (props.phase === 'active') return `Проголосовали: ${props.readyCount} из ${props.participantCount}`
  if (props.phase === 'completed') return `Итоговая оценка: ${props.result}`
  return 'Ожидаем начала голосования'
})
</script>

<template>
  <UiPanel class="arena" :data-phase="phase" aria-label="Игровой стол">
    <div class="table-inlay" aria-hidden="true">
      <svg viewBox="0 0 720 340" preserveAspectRatio="none" fill="none">
        <path d="M20 56V20H56 M664 20H700V56 M700 284V320H664 M56 320H20V284" stroke="#b58a55" stroke-width="1.5" />
        <path d="M26 82V26H82 M638 26H694V82 M694 258V314H638 M82 314H26V258" stroke="#805331" stroke-width="1" />
        <path d="M37 170H166M554 170H683 M48 162H137 M583 162H672 M48 178H137 M583 178H672" stroke="#9a7145" stroke-width="1" />
        <g v-for="x in [91, 629]" :key="x" :transform="`translate(${x} 170)`" stroke="#a57b4d">
          <path d="M0 -32L12 -12L32 0L12 12L0 32L-12 12L-32 0L-12 -12Z M0 -20L20 0L0 20L-20 0Z" />
          <path d="M0 -12V12M-12 0H12" />
          <circle r="5" />
        </g>
      </svg>
    </div>
    <UiMedallion
      :title="phase === 'completed' ? 'Итог' : 'Совет'"
      :value="displayValue"
      :caption="phase === 'active' ? 'Голоса' : phase === 'completed' ? 'Медиана' : 'Ожидание'"
      :tone="phase === 'active' ? 'magic' : phase === 'completed' ? 'gold' : 'neutral'"
      :compact-value="phase === 'active'"
      :label="accessibleLabel"
      value-id="result"
    />
  </UiPanel>
</template>

<style scoped>
.arena {
  display: grid;
  place-items: center;
  position: relative;
  isolation: isolate;
  min-width: 0;
  padding: 28px 16px;
  overflow: hidden;
  border-radius: 0;
  border-color: #936c42;
  background: radial-gradient(ellipse at 50% 45%, #9b63351a, #100703a0 92%), url('../../assets/wood.webp') center / auto, 220px 100%;
  box-shadow: inset 0 0 0 3px #1b100a, inset 0 0 0 5px #765033, inset 0 0 0 7px #28170e, inset 0 0 42px #080403c9, 0 4px 10px #0008;
}

.table-inlay {
  position: absolute;
  inset: 10px;
  z-index: -1;
  opacity: .55;
  pointer-events: none;
}

.table-inlay svg { width: 100%; height: 100%; display: block; }

</style>
