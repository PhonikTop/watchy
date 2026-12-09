<script setup lang="ts">
import { UiButton, UiPanel } from '../../components/ui'
import type { RoundPhase } from '../../domain/round'

defineProps<{ phase: RoundPhase }>()
defineEmits<{ close: []; restart: [] }>()

const messages: Record<RoundPhase, string> = {
  idle: 'Начните раунд, чтобы участники могли отправить оценки.',
  active: '',
  completed: 'Итог зафиксирован. Можно начать новый раунд или закрыть голосование.',
}
</script>

<template>
  <UiPanel class="round-state-panel grid">
    <div class="round-state-copy">
      <h2>{{ phase === 'idle' ? 'Готовы начать?' : 'Раунд завершён' }}</h2>
      <p class="lobby-help">{{ messages[phase] }}</p>
    </div>
    <div class="round-state-actions flex items-center flex-wrap gap-[8px]">
      <UiButton v-if="phase === 'completed'" type="button" @click="$emit('close')" variant="secondary">Закрыть раунд</UiButton>
      <UiButton type="button" @click="$emit('restart')" variant="primary">{{ phase === 'idle' ? 'Начать голосование' : 'Новый раунд' }}</UiButton>
    </div>
  </UiPanel>
</template>

<style scoped>
.round-state-panel {
  padding: 24px;
  gap: 20px;
}

.round-state-copy h2 {
  margin: 0 0 8px;
  font-size: 1.45rem;
}

.round-state-actions {
  justify-content: flex-end;
}

@media (max-width: 460px) {
  .round-state-panel {
    padding: 16px;
  }
  .round-state-actions > button {
    flex: 1 1 100%;
  }
}
</style>
