<script setup lang="ts" generic="T extends string">
import { computed } from 'vue'
import UiPlayingCard from './UiPlayingCard.vue'
import { createHand, handColumns } from './card-hand.js'
import type { PlayingCardOption } from './types.js'

const props = defineProps<{
  cards: readonly PlayingCardOption<T>[]
  selected: T | null
  label: string
  deckId?: string
}>()
defineEmits<{ select: [value: T] }>()
const hand = computed(() => createHand(props.cards))
const columns = computed(() => handColumns(props.cards, props.selected))

function navigate(event: KeyboardEvent) {
  const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End']
  if (!keys.includes(event.key) || !(event.currentTarget instanceof HTMLElement)) return
  const buttons = Array.from(event.currentTarget.querySelectorAll('button'))
  let index = buttons.findIndex((button) => button === document.activeElement)
  if (index < 0 || !buttons.length) return
  event.preventDefault()
  if (event.key === 'Home') index = 0
  else if (event.key === 'End') index = buttons.length - 1
  else {
    const direction = ['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 1
    index = (index + direction + buttons.length) % buttons.length
  }
  buttons[index].focus()
}
</script>

<template>
  <div class="deck-scroll min-w-0">
    <div
      v-if="cards.length"
      :id="deckId"
      class="deck grid min-w-0"
      role="group"
      :aria-label="label"
      :style="{ '--hand-columns': columns, '--deck-count': cards.length }"
      @keydown="navigate"
    >
      <UiPlayingCard
        v-for="card in hand"
        :key="card.value"
        :value="card.value"
        :label="card.label"
        :glow="card.glow"
        :selected="card.value === selected"
        :style="card.style"
        fan
        @select="$emit('select', card.value)"
      />
    </div>
  </div>
</template>

<style scoped>
.deck-scroll {
  overflow-x: auto;
  scrollbar-width: thin;
  scrollbar-color: #987047 #25180f;
}

.deck {
  grid-template-columns: repeat(var(--deck-count), minmax(64px, 1fr));
  justify-items: center;
  align-items: center;
  gap: 10px;
  padding: 22px 6px 18px;
}

@media (max-width: 1100px) {
  .deck { gap: 8px; }
}

/* The compact hand keeps ten cards in stable touch lanes. */
@media (max-width: 1024px), (max-width: 1366px) and (hover: none) and (pointer: coarse) {
  .deck-scroll {
    container: hand / inline-size;
    overflow: visible;
    margin-inline: -10px;
  }

  .deck {
    --hand-card-width: clamp(58px, 20cqw, 134px);
    --hand-lift: clamp(35px, 9cqw, 54px);
    --hand-inset: max(5px, calc(var(--hand-card-width) * .09));
    --hand-top: calc(var(--hand-lift) + 16px);
    grid-template-columns: var(--hand-columns);
    gap: 0;
    align-items: stretch;
    justify-items: stretch;
    height: calc(var(--hand-card-width) * 184 / 130 + var(--hand-top) + 25px);
    padding: 0 var(--hand-inset);
  }

  @container hand (min-width: 650px) {
    .deck { --hand-card-width: clamp(80px, 12.5cqw, 150px); }
  }

}

@media (max-width: 360px) {
  .deck { --hand-card-width: 58px; }
}
</style>
