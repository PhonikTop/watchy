import { z } from 'zod'
import type { Participant, RoundPhase, RoundResult } from './round'

export const roomIds = ['frontend', 'backend', 'product'] as const
export type RoomId = (typeof roomIds)[number]
export type Role = 'voter' | 'observer'

export interface Room {
  id: RoomId
  name: string
  task: string
  participants: Participant[]
  phase: RoundPhase
}

export interface RoomSummary {
  id: RoomId
  name: string
  task: string
  phase: RoundPhase
  count: number
  ready: number
  result: RoundResult
}

export const joinSchema = z.object({
  roomId: z.enum(roomIds),
  nickname: z.string().trim().min(1, 'Введите никнейм').max(24, 'Не более 24 символов'),
  role: z.enum(['voter', 'observer']),
})

export type Session = z.infer<typeof joinSchema>

export const roleLabels: Record<Role, string> = {
  voter: 'Голосующий',
  observer: 'Наблюдатель',
}
