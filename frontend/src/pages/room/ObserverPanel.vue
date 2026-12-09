<script setup lang="ts">
import { UiIcon, UiPanel } from '../../components/ui'
import { computed } from 'vue'
import { voteValues, type Participant, type RoundPhase } from '../../domain/round'
const props = defineProps<{
  participants: Participant[]
  readyCount: number
  nickname: string
  phase: RoundPhase
  concealVotes?: boolean
}>()

const headings: Record<RoundPhase, string> = {
  idle: 'Ожидание раунда',
  active: 'Ход голосования',
  completed: 'Голосование завершено',
}

const progress = computed(() =>
  props.participants.length
    ? Math.round(100 * props.readyCount / props.participants.length)
    : 0,
)
const distribution = computed(() =>
  voteValues
    .map((value) => ({
      value,
      count: props.participants.filter((participant) => participant.vote === value).length,
    }))
    .filter((item) => item.count > 0),
)
</script>

<template>
  <UiPanel class="observer-panel" aria-labelledby="observer-heading">
    <div class="observer-heading flex-between flex-wrap gap-[8px]">
      <h2 id="observer-heading" class="flex items-center gap-[8px]"><UiIcon name="eye" />Режим наблюдателя</h2>
      <span class="observer-tag">Только просмотр</span>
    </div>
    <p class="lobby-help observer-intro">{{ headings[phase] }} · {{ progress }}% участников отправили голос.</p>
    <div class="observer-grid grid min-w-0">
      <div class="observer-distribution">
        <h3>Распределение голосов</h3>
        <p v-if="concealVotes" class="lobby-help">Оценки откроются после завершения голосования.</p>
        <div v-else-if="distribution.length" class="tally-list flex gap-[8px] flex-wrap">
          <div
            v-for="item in distribution"
            :key="item.value"
            class="tally flex items-center gap-[6px]"
          >
            <span>{{ item.value }}</span>
            <small>× {{ item.count }}</small>
          </div>
        </div>
        <p v-else class="lobby-help">Пока нет голосов</p>
      </div>
      <div class="observer-info">
        <h3>Ваш профиль</h3>
        <p class="observer-person flex items-center gap-[8px] min-w-0">
          <UiIcon name="eye" />
          <span>{{ nickname }} <small>· вы</small></span>
        </p>
        <p class="lobby-help">Вы не участвуете в подсчёте оценки и не управляете раундом.</p>
      </div>
    </div>
  </UiPanel>
</template>

<style scoped>
.observer-panel {
  padding: 20px 24px;
}

.observer-heading h2 svg {
  color: var(--gold);
}

.observer-tag {
  color: var(--dim);
  border: 1px solid #806950;
  border-radius: 999px;
  padding: 4px 9px;
  font-size: .75rem;
}

.observer-intro {
  margin-top: 8px;
}

.observer-grid {
  margin-top: 18px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.observer-grid > div {
  background: #1d1510;
  border: 1px solid #624b37;
  border-radius: 9px;
  padding: 14px;
}

.observer-grid h3 {
  margin-bottom: 12px;
  color: var(--gold);
}

.tally {
  padding: 7px 10px;
  border-radius: 7px;
  background: #443322;
  border: 1px solid #8e6e49;
}

.tally span {
  font: 700 1.2rem/1 var(--serif);
}

.tally small {
  color: var(--dim);
  font-size: .75rem;
}

.observer-person {
  margin-bottom: 8px;
  font-size: .9rem;
  overflow-wrap: anywhere;
}

.observer-person svg {
  color: var(--gold);
  flex-shrink: 0;
}

.observer-person small {
  color: var(--dim);
}

@media (max-width: 560px) {
  .observer-panel {
    padding: 16px;
  }
  .observer-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
