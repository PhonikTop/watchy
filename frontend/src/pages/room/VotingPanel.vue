<script setup lang="ts">
import { UiButton, UiCardDeck, UiIcon, UiPanel } from '../../components/ui'
import { computed } from 'vue'
import type { Vote } from '../../domain/round'
import { voteDeck } from '../../data/voteDeck'

const props = defineProps<{ selected: Vote | null; submitted: Vote | null; announcement: string }>()
defineEmits<{ select: [value: Vote]; clear: []; submit: []; finish: [] }>()
const sent = computed(() => props.submitted !== null && props.selected === props.submitted)
</script>

<template>
  <UiPanel class="voting" aria-labelledby="vote-heading">
    <div class="voting-header flex-between flex-wrap gap-[8px]">
      <h2 id="vote-heading" class="flex items-center gap-[8px]"><UiIcon name="cards" />Ваша оценка</h2>
      <span id="selection-note" class="selection-note" :class="{ sent }">{{ sent ? `Голос отправлен: ${submitted}` : selected !== null ? `Выбрано: ${selected}` : 'Выберите одну карту' }}</span>
    </div>
    <p class="lobby-help vote-help">Оцените сложность задачи по шкале Planning Poker.</p>
    <UiCardDeck
      deck-id="deck"
      :cards="voteDeck"
      :selected="selected"
      label="Оценка задачи"
      @select="$emit('select', $event)"
    />
    <div class="actions grid items-center">
      <UiButton
        id="clear"
        class="clear"
        type="button"
        :disabled="selected === null"
        @click="$emit('clear')"
        variant="secondary"
      >Очистить выбор</UiButton>
      <UiButton
        id="submit"
        type="button"
        :disabled="selected === null || sent"
        @click="$emit('submit')"
        variant="primary"
      >{{ sent ? 'Голос отправлен' : 'Отправить голос' }}</UiButton>
    </div>
    <div class="finish-row flex justify-center">
      <button class="finish-round" type="button" @click="$emit('finish')">Завершить голосование <span aria-hidden="true">→</span></button>
    </div>
    <p id="announcement" class="sr-only" role="status">{{ announcement }}</p>
  </UiPanel>
</template>

<style scoped>
.voting {
  padding: 20px 24px 12px;
}

.voting-header h2 svg {
  color: var(--gold);
  width: 23px;
  height: 23px;
}

.selection-note {
  font-size: .75rem;
  color: var(--gold);
  font-weight: 600;
}

.selection-note.sent {
  color: var(--success);
}

.vote-help {
  margin-top: 6px;
}

.actions {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
  gap: 10px;
}

.finish-row {
  margin-top: 12px;
  padding-top: 6px;
  border-top: 1px solid #74583b66;
}

.finish-round {
  min-height: 44px;
  padding: 6px 10px;
  background: transparent;
  border: 0;
  color: #d5b997;
  font-size: .8rem;
  font-weight: 600;
}

.finish-round:hover {
  color: var(--gold);
  text-decoration: underline;
  text-underline-offset: 4px;
}

@media (max-width: 1100px) {
  .voting {
    padding: 18px 18px 10px;
  }
}

@media (max-width: 400px) {
  .voting {
    padding-inline: 14px;
  }
}

@media (max-width: 360px) {
  .actions {
    grid-template-columns: minmax(0, 1fr);
  }
}
/* Compact voting actions; the hand geometry belongs to UiCardDeck. */
@media (max-width: 1024px), (max-width: 1366px) and (hover: none) and (pointer: coarse) {
  .voting { padding: 13px 12px 8px; }
  .voting-header { padding-inline: 3px; }
  .voting-header h2 { font-size: 1.12rem; }
  .vote-help { display: none; }

  .actions { grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr); gap: 8px; }
  .actions .primary, .actions .secondary { min-height: 48px; padding: 8px; }
  .actions .primary { font-size: 1rem; }
  .actions .secondary { font-size: .78rem; }
  .finish-row { margin-top: 8px; padding-top: 2px; }
}

</style>
