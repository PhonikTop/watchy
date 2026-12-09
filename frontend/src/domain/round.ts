export const voteValues = ['0', '1', '2', '3', '5', '8', '13', '21', '34', '?'] as const
export type Vote = (typeof voteValues)[number]
export type RoundResult = number | '—' | '?'
export type RoundPhase = 'idle' | 'active' | 'completed'

export const phaseLabels: Record<RoundPhase, string> = {
  idle: 'Голосования нет',
  active: 'Голосование активно',
  completed: 'Итог голосования',
}

export interface Participant {
  id: number
  name: string
  ready: boolean
  vote: Vote | null
}

export function medianVote(votes: readonly (Vote | null)[]): number | '?' {
  const values = votes
    .filter((vote) => vote !== null && vote !== '?')
    .map(Number)
    .sort((a, b) => a - b)
  const n = values.length
  return n ? (values[Math.floor((n - 1) / 2)] + values[Math.floor(n / 2)]) / 2 : '?'
}
