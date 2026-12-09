import { medianVote, type Participant, type RoundPhase, type RoundResult, type Vote } from './round'
import type { Room, RoomId, RoomSummary, Session } from './rooms'

export const DEFAULT_DURATION = 150

export interface RoomState {
  task: string
  duration: number
  seconds: number
  phase: RoundPhase
  participants: Participant[]
  localBallots: Participant[]
}

function createRoomState(room: Room): RoomState {
  return {
    task: room.task,
    duration: DEFAULT_DURATION,
    seconds: room.phase === 'completed' ? 0 : DEFAULT_DURATION,
    phase: room.phase,
    participants: room.participants.map((participant) => ({ ...participant })),
    localBallots: [],
  }
}

export function createRoomStates(rooms: readonly Room[]): Record<RoomId, RoomState> {
  return Object.fromEntries(
    rooms.map((room) => [room.id, createRoomState(room)]),
  ) as Record<RoomId, RoomState>
}

export function storedParticipants(state: RoomState): Participant[] {
  return [...state.participants, ...state.localBallots]
}

export function findBallot(state: RoomState, nickname: string): Participant | undefined {
  return state.localBallots.find((participant) => participant.name === nickname)
}

export function participantsForSession(state: RoomState, session: Session): Participant[] {
  const members = storedParticipants(state)
  if (session.role !== 'voter') return members

  const own = findBallot(state, session.nickname)
  if (state.phase === 'completed' && !own) return members

  return [
    { id: 0, name: session.nickname, ready: !!own?.ready, vote: own?.vote ?? null },
    ...members.filter((participant) => participant !== own),
  ]
}

export function countReady(participants: Participant[]): number {
  return participants.filter((participant) => participant.ready).length
}

export function calculateResult(participants: Participant[]): RoundResult {
  return participants.some((participant) => participant.ready)
    ? medianVote(participants.map((participant) => participant.vote))
    : '—'
}

export function summarizeRoom(room: Room, state: RoomState): RoomSummary {
  const members = storedParticipants(state)
  return {
    id: room.id,
    name: room.name,
    task: state.task,
    phase: state.phase,
    count: members.length,
    ready: countReady(members),
    result: state.phase === 'completed' ? calculateResult(members) : '—',
  }
}

export function recordVote(state: RoomState, nickname: string, vote: Vote): void {
  const own = findBallot(state, nickname)
  if (own) {
    own.vote = vote
    own.ready = true
    return
  }
  state.localBallots.push({
    id: 1000 + state.localBallots.length,
    name: nickname,
    ready: true,
    vote,
  })
}

export function resetVotes(state: RoomState): void {
  state.localBallots = []
  for (const participant of state.participants) {
    participant.ready = false
    participant.vote = null
  }
}
