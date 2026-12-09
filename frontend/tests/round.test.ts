import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, disposePinia, setActivePinia, type Pinia } from 'pinia'
import { useRoundStore } from '../src/stores/round'
import { medianVote } from '../src/domain/round'
import { settingsSchema } from '../src/domain/settings'
import { joinSchema } from '../src/domain/rooms'

describe('domain', () => {

  it('calculates medians, ignoring unknown votes', () => {
    expect(medianVote(['8', '3', '5'])).toBe(5)
    expect(medianVote(['8', '5', '?', null])).toBe(6.5)
    expect(medianVote(['?', null])).toBe('?')
    expect(medianVote(['0'])).toBe(0)
  })

  it('validates and trims settings', () => {
    expect(settingsSchema.parse({ task: ' Task ', duration: 10 })).toEqual({ task: 'Task', duration: 10 })
    for (const duration of [0, 9, 3601, 10.5, NaN])
      expect(settingsSchema.safeParse({ task: 'Task', duration }).success).toBe(false)
    expect(settingsSchema.safeParse({ task: '  ', duration: 10 }).success).toBe(false)
  })

  it('validates joining a room', () => {
    expect(joinSchema.parse({ roomId: 'frontend', nickname: ' Raven ', role: 'observer' }).nickname).toBe('Raven')
    for (const input of [{ roomId: 'bad', nickname: 'Raven', role: 'voter' }, { roomId: 'frontend', nickname: ' ', role: 'observer' }, { roomId: 'frontend', nickname: 'Raven', role: 'admin' }, { roomId: 'frontend', nickname: 'x'.repeat(25), role: 'voter' }])
      expect(joinSchema.safeParse(input).success).toBe(false)
  })
})

describe('round store', () => {
  let pinia: Pinia
  beforeEach(() => {
    vi.useFakeTimers()
    pinia = createPinia()
    setActivePinia(pinia)
  })
  afterEach(() => {
    disposePinia(pinia)
    vi.useRealTimers()
  })
  function voter() {
    const round = useRoundStore()
    round.joinRoom({ roomId: 'frontend', nickname: 'Raven', role: 'voter' })
    return round
  }

  it('starts in the lobby and refuses invalid sessions', () => {
    const round = useRoundStore()
    expect(round.session).toBeNull()
    expect(round.joinRoom({ roomId: 'unknown', nickname: 'Raven', role: 'voter' })).toBe(false)
    expect(round.session).toBeNull()
  })

  it('adds the named voter and calculates the actual median', () => {
    const round = voter()
    expect(round.result).toBe(8)
    expect(round.participants[0].name).toBe('Raven')
    expect(round.participants).toHaveLength(8)
    round.selectVote('3')
    round.submitVote()
    expect(round.result).toBe(6.5)
    expect(round.participants[0].vote).toBe('3')
    expect(round.readyCount).toBe(4)
  })

  it('clears selection without deleting the submitted vote', () => {
    const round = voter()
    round.selectVote('3')
    round.submitVote()
    round.clearVote()
    round.submitVote()
    expect(round.selected).toBeNull()
    expect(round.submitted).toBe('3')
  })

  it('resets the round and preserves task', () => {
    const round = voter()
    const task = round.task
    round.resetRound(30)
    expect(round.result).toBe('—')
    expect(round.participants.every(p => !p.ready && p.vote === null)).toBe(true)
    expect(round.time).toBe('00:30')
    expect(round.task).toBe(task)
  })

  it('starts, pauses, finishes on expiry and starts a new round', () => {
    const round = voter()
    round.saveSettings({ task: 'Task', duration: 10 })
    round.toggleTimer()
    vi.advanceTimersByTime(2000)
    expect(round.time).toBe('00:08')
    round.toggleTimer()
    vi.advanceTimersByTime(4000)
    expect(round.time).toBe('00:08')
    round.toggleTimer()
    vi.advanceTimersByTime(8000)
    expect(round.time).toBe('00:00')
    expect(round.running).toBe(false)
    expect(round.phase).toBe('completed')
    round.toggleTimer()
    expect(round.running).toBe(false)
    round.resetRound()
    round.toggleTimer()
    expect(round.time).toBe('00:10')
    expect(round.running).toBe(true)
  })

  it('does not mutate the round on invalid settings', () => {
    const round = voter()
    const task = round.task
    round.saveSettings({ task: 'Invalid', duration: 1 })
    round.resetRound(5000)
    expect(round.task).toBe(task)
    expect(round.duration).toBe(150)
    expect(round.result).toBe(8)
  })

  it('isolates rooms and remembers their local state', () => {
    const round = voter()
    round.saveSettings({ task: 'Changed', duration: 30 })
    round.resetRound()
    round.toggleTimer()
    round.leaveRoom()
    expect(round.running).toBe(false)
    round.joinRoom({ roomId: 'backend', nickname: 'Raven', role: 'voter' })
    expect(round.task).not.toBe('Changed')
    expect(round.readyCount).toBe(4)
    expect(round.phase).toBe('completed')
    round.joinRoom({ roomId: 'frontend', nickname: 'Raven', role: 'observer' })
    expect(round.task).toBe('Changed')
    expect(round.readyCount).toBe(0)
    expect(round.duration).toBe(30)
  })

  it('observer is excluded from voting and cannot mutate the round', () => {
    const round = useRoundStore()
    round.joinRoom({ roomId: 'frontend', nickname: 'Raven', role: 'observer' })
    expect(round.participants).toHaveLength(7)
    expect(round.readyCount).toBe(3)
    expect(round.result).toBe(8)
    const task = round.task
    round.selectVote('13')
    round.submitVote()
    round.clearVote()
    round.toggleTimer()
    round.saveSettings({ task: 'Changed', duration: 20 })
    round.resetRound()
    round.finishRound()
    round.closeRound()
    expect(round.phase).toBe('active')
    expect(round.selected).toBeNull()
    expect(round.submitted).toBeNull()
    expect(round.task).toBe(task)
    expect(round.running).toBe(false)
    expect(round.readyCount).toBe(3)
  })

  it('shows three phases and preserves the completed result across sessions', () => {
    const round = voter()
    expect(round.roomSummaries.map(r => r.phase)).toEqual(['active', 'completed', 'idle'])
    expect(round.roomSummaries[1].result).toBe(5)
    round.selectVote('3')
    round.submitVote()
    round.finishRound()
    expect(round.phase).toBe('completed')
    expect(round.result).toBe(6.5)
    round.selectVote('13')
    round.submitVote()
    expect(round.result).toBe(6.5)
    round.leaveRoom()
    expect(round.roomSummaries[0].result).toBe(6.5)
    round.joinRoom({ roomId: 'frontend', nickname: 'Viewer', role: 'observer' })
    expect(round.result).toBe(6.5)
    round.closeRound()
    expect(round.phase).toBe('completed')
    round.joinRoom({ roomId: 'frontend', nickname: 'Raven', role: 'voter' })
    round.closeRound()
    expect(round.phase).toBe('idle')
    round.selectVote('5')
    round.submitVote()
    expect(round.readyCount).toBe(0)
    round.resetRound()
    expect(round.phase).toBe('active')
    expect(round.result).toBe('—')
  })

  it('derives the submitted vote from the current session and recorded ballot', () => {
    const round = voter()
    round.selectVote('0')
    round.submitVote()
    expect(round.submitted).toBe('0')
    round.selectVote('8')
    round.submitVote()
    expect(round.roomStates.frontend.localBallots).toHaveLength(1)
    round.leaveRoom()
    expect(round.submitted).toBeNull()
    round.joinRoom({ roomId: 'frontend', nickname: 'Raven', role: 'observer' })
    expect(round.submitted).toBeNull()
    round.joinRoom({ roomId: 'frontend', nickname: 'Raven', role: 'voter' })
    expect(round.submitted).toBe('8')
    expect(round.selected).toBe('8')
    round.resetRound()
    expect(round.submitted).toBeNull()
  })

  it('clears intervals when Pinia is disposed', () => {
    const round = voter()
    round.toggleTimer()
    expect(vi.getTimerCount()).toBe(1)
    round.$dispose()
    expect(vi.getTimerCount()).toBe(0)
  })
})
