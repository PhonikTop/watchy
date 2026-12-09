import { voteValues, type Vote } from '../domain/round'
import type { PlayingCardOption } from '../components/ui'

const cardGlow: Record<Vote, string> = {
  '0': '#b46bff',
  '1': '#47c9ff',
  '2': '#a9e55b',
  '3': '#d36bff',
  '5': '#ffd05b',
  '8': '#ffab4d',
  '13': '#ff7955',
  '21': '#ff89ad',
  '34': '#b4a2ff',
  '?': '#e5c58c',
}

export const voteDeck: readonly PlayingCardOption<Vote>[] = voteValues.map(value => ({
  value,
  glow: cardGlow[value],
  label: value === '?' ? 'Не могу оценить' : `Оценка ${value}`,
}))
