<script setup lang="ts">
import { UiProgress } from '../../components/ui'
import type { RoundPhase, RoundResult } from '../../domain/round'

defineProps<{
  result: RoundResult
  phase: RoundPhase
  readyCount: number
  participantCount: number
}>()
</script>

<template>
  <section class="phone-summary" :data-phase="phase" aria-label="Ход раунда">
    <div class="summary-row" role="status" aria-live="polite" aria-atomic="true">
      <div class="summary-copy">
        <h2>{{ phase === 'completed' ? 'Итог раунда' : phase === 'active' ? 'Голоса' : 'Ожидание раунда' }}</h2>
        <p v-if="phase === 'active'">{{ readyCount === participantCount && participantCount > 0 ? 'Все голоса приняты' : 'Голосование продолжается' }}</p>
        <p v-else-if="phase === 'completed'">{{ result === '?' || result === '—' ? 'Нет числовых оценок' : 'Медиана оценок' }}</p>
        <p v-else>Голосование ещё не началось</p>
      </div>
      <div v-if="phase === 'active'" class="summary-value" :aria-label="`${readyCount} из ${participantCount}`">
        {{ readyCount }}<span class="summary-total"> / {{ participantCount }}</span>
      </div>
      <div v-else-if="phase === 'completed'" class="summary-value">{{ result }}</div>
      <span v-else class="summary-value" aria-hidden="true">—</span>
    </div>
    <UiProgress v-if="phase === 'active'" class="phone-progress" :value="readyCount" :max="participantCount" label="Прогресс голосования" tone="magic" />
  </section>
</template>

<style scoped>
.phone-summary {
  min-width: 0;
  position: relative;
  padding: 13px 15px;
  border-block: 1px solid #b58a55;
  background: linear-gradient(90deg, #21140eeb, #372317f5 48%, #21140eeb);
  box-shadow: inset 0 2px #160d08, inset 0 -2px #160d08, 0 3px 9px #0006;
}

.summary-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.summary-copy { min-width: 0; }
.summary-copy h2 { color: var(--gold); font-size: 1.125rem; }
.summary-copy p { color: #ead6b4; font-size: .875rem; line-height: 1.4; margin-top: 3px; }
.summary-value {
  flex-shrink: 0;
  color: #f7dfb7;
  font: 500 clamp(1.8rem, 8vw, 2.5rem)/1.1 var(--serif);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  text-shadow: 0 2px 4px #000;
}
.summary-total { color: #d8bd99; font-size: .64em; }
.phone-progress {
  height: 6px;
  margin-top: 12px;
  border: 1px solid #89673f;
  background: #160e0a;
  border-radius: 2px;
  overflow: hidden;
}

.phone-summary[data-phase='completed'] .summary-value { color: #ffe0a0; }
</style>
