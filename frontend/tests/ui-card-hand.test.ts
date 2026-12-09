import { describe, expect, it } from 'vitest'
import { createHand, handColumns } from '../src/components/ui/card-hand'

const cards = ['0', '1', '2', '3', '5', '8', '13', '21', '34', '?'].map(value => ({ value }))

describe('UI card hand', () => {
  it('preserves the ten values and symmetric geometry', () => {
    const hand = createHand(cards)
    expect(hand.map(card => card.value)).toEqual(cards.map(card => card.value))
    expect(hand[0].style['--fan-angle']).toBe('-5deg')
    expect(hand[9].style['--fan-angle']).toBe('5deg')
    expect(hand[0].style['--fan-drop']).toBe(hand[9].style['--fan-drop'])
  })
  it('leaves a full slot for a selected card and the last card', () => {
    expect(handColumns(cards, '5').split('var(--hand-card-width)')).toHaveLength(3)
    expect(handColumns(cards, '?').split('var(--hand-card-width)')).toHaveLength(2)
    expect(handColumns(cards, null).split('var(--hand-card-width)')).toHaveLength(2)
  })
  it('handles empty and single-card groups', () => {
    expect(createHand([])).toEqual([])
    expect(handColumns([], null)).toBe('')
    expect(createHand([{ value: '?' }])[0].style['--fan-angle']).toBe('0deg')
  })
})
