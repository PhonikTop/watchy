import { describe, expect, it } from 'vitest'
import { demoRooms } from '../src/data/demoRooms'
import {
  calculateResult,
  countReady,
  createRoomStates,
  findBallot,
  participantsForSession,
  recordVote,
  resetVotes,
  summarizeRoom,
} from '../src/domain/room-state'
import type { Session } from '../src/domain/rooms'

const voter: Session = { roomId: 'frontend', nickname: 'Raven', role: 'voter' }

describe('room state (pure domain functions)', () => {
  it('creates independent room states without mutating demo fixtures', () => {
    const first = createRoomStates(demoRooms)
    const second = createRoomStates(demoRooms)
    resetVotes(first.frontend)
    expect(countReady(first.frontend.participants)).toBe(0)
    expect(countReady(first.backend.participants)).toBe(4)
    expect(countReady(second.frontend.participants)).toBe(3)
    expect(countReady(demoRooms[0].participants)).toBe(3)
  })

  it('updates a submitted ballot instead of creating duplicate participants', () => {
    const state = createRoomStates(demoRooms).frontend
    recordVote(state, voter.nickname, '3')
    recordVote(state, voter.nickname, '13')
    expect(state.localBallots).toHaveLength(1)
    expect(findBallot(state, voter.nickname)?.vote).toBe('13')
    const participants = participantsForSession(state, voter)
    expect(participants).toHaveLength(8)
    expect(participants[0]).toEqual({ id: 0, name: 'Raven', ready: true, vote: '13' })
    expect(calculateResult(participants)).toBe(8)
  })

  it('excludes an observer and does not add a new voter to a completed round', () => {
    const states = createRoomStates(demoRooms)
    expect(participantsForSession(states.frontend, { ...voter, role: 'observer' })).toHaveLength(7)
    expect(participantsForSession(states.backend, { ...voter, roomId: 'backend' })).toHaveLength(4)
  })

  it('only exposes a final result in a completed room summary', () => {
    const states = createRoomStates(demoRooms)
    expect(summarizeRoom(demoRooms[0], states.frontend).result).toBe('—')
    expect(summarizeRoom(demoRooms[1], states.backend).result).toBe(5)
    recordVote(states.frontend, voter.nickname, '3')
    states.frontend.phase = 'completed'
    expect(summarizeRoom(demoRooms[0], states.frontend).result).toBe(6.5)
    resetVotes(states.frontend)
    expect(calculateResult(states.frontend.participants)).toBe('—')
  })
})
