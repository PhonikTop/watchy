import type { PlayingCardOption } from './types'

/** Symmetric offsets, with a defined center even for a single card. */
export function createHand<T extends string>(cards: readonly PlayingCardOption<T>[]) {
  const midpoint = (cards.length - 1) / 2
  return cards.map((card, index) => {
    const offset = midpoint > 0 ? (index - midpoint) / midpoint : 0
    return {
      ...card,
      style: {
        '--fan-order': index + 1,
        '--fan-angle': `${offset * 5}deg`,
        '--fan-drop': `${offset * offset * 12}px`,
      },
    }
  })
}

/** Leave the raised card and the last card a full visible slot. */
export function handColumns<T extends string>(cards: readonly PlayingCardOption<T>[], selected: T | null) {
  return cards.map((card, index) =>
    card.value === selected || index === cards.length - 1
      ? 'var(--hand-card-width)'
      : 'minmax(0, 1fr)',
  ).join(' ')
}
