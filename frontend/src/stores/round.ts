import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { useCountdown } from '../composables/useCountdown'
import type { RoundPhase, RoundResult, Vote } from '../domain/round'
import { durationSchema, settingsSchema, type RoundSettings } from '../domain/settings'
import { joinSchema, type Session } from '../domain/rooms'
import { demoRooms } from '../data/demoRooms'
import {
  calculateResult,
  countReady,
  createRoomStates,
  DEFAULT_DURATION,
  findBallot,
  participantsForSession,
  recordVote,
  resetVotes,
  summarizeRoom,
} from '../domain/room-state'

export const useRoundStore = defineStore('round', () => {
  // Shared, in-memory data for both routes.
  const session = ref<Session | null>(null)
  const previousSession = ref<Session | null>(null)
  const roomStates = ref(createRoomStates(demoRooms))

  // The current session's draft and accessibility feedback.
  const selected = ref<Vote | null>(null)
  const announcement = ref('')

  const current = computed(() =>
    session.value ? roomStates.value[session.value.roomId] : null,
  )
  const room = computed(() => demoRooms.find((item) => item.id === session.value?.roomId))
  const isVoter = computed(() => session.value?.role === 'voter')
  const phase = computed<RoundPhase>(() => current.value?.phase ?? 'idle')
  const canVote = computed(() => isVoter.value && phase.value === 'active')

  // The recorded ballot is the single source of truth for a submitted vote.
  const submitted = computed(() => {
    if (!isVoter.value || !current.value || !session.value) return null
    return findBallot(current.value, session.value.nickname)?.vote ?? null
  })
  const task = computed(() => current.value?.task ?? '')
  const duration = computed(() => current.value?.duration ?? DEFAULT_DURATION)
  const seconds = computed(() => current.value?.seconds ?? DEFAULT_DURATION)

  const participants = computed(() => {
    if (!current.value || !session.value) return []
    return participantsForSession(current.value, session.value)
  })
  const readyCount = computed(() => countReady(participants.value))
  const result = computed<RoundResult>(() =>
    phase.value === 'idle' ? '—' : calculateResult(participants.value),
  )
  const roomSummaries = computed(() =>
    demoRooms.map((item) => summarizeRoom(item, roomStates.value[item.id])),
  )

  const timer = useCountdown(seconds, tick)

  function tick() {
    if (!current.value) {
      timer.stop()
      return
    }
    current.value.seconds = Math.max(0, current.value.seconds - 1)
    if (current.value.seconds === 0) {
      finishRound()
      announcement.value = 'Время вышло. Голосование завершено'
    }
  }

  function leaveRoom() {
    timer.stop()
    selected.value = null
    announcement.value = ''
    session.value = null
  }

  function joinRoom(input: unknown) {
    const parsed = joinSchema.safeParse(input)
    if (!parsed.success) return false

    leaveRoom()
    session.value = parsed.data
    previousSession.value = parsed.data

    selected.value = submitted.value
    return true
  }

  function toggleTimer() {
    if (canVote.value && current.value) timer.toggle()
  }

  function selectVote(value: Vote) {
    if (!canVote.value) return
    selected.value = value
    announcement.value = `Выбрана карта ${value}`
  }

  function clearVote() {
    if (!canVote.value) return
    selected.value = null
    announcement.value = 'Выбор очищен'
  }

  function submitVote() {
    const state = current.value
    const activeSession = session.value
    const vote = selected.value
    if (!canVote.value || !state || !activeSession || vote === null || vote === submitted.value) return

    recordVote(state, activeSession.nickname, vote)
    announcement.value = `Голос ${vote} отправлен`
  }

  function resetTimer(nextDuration: number) {
    if (!current.value) return
    timer.stop()
    current.value.duration = nextDuration
    current.value.seconds = nextDuration
  }

  function saveSettings(settings: RoundSettings) {
    if (!isVoter.value || !current.value || phase.value === 'completed') return
    const parsed = settingsSchema.safeParse(settings)
    if (!parsed.success) return

    current.value.task = parsed.data.task
    resetTimer(parsed.data.duration)
    announcement.value = 'Настройки сохранены'
  }

  function resetRound(nextDuration = duration.value) {
    if (!isVoter.value || !current.value || !durationSchema.safeParse(nextDuration).success) return

    current.value.phase = 'active'
    selected.value = null
    resetVotes(current.value)
    resetTimer(nextDuration)
    announcement.value = 'Начат новый раунд'
  }

  function finishRound() {
    if (!canVote.value || !current.value) return
    timer.stop()
    current.value.phase = 'completed'
    announcement.value = 'Голосование завершено'
  }

  function closeRound() {
    if (!isVoter.value || !current.value || phase.value !== 'completed') return
    resetRound()
    current.value.phase = 'idle'
    announcement.value = 'Голосования нет'
  }

  return {
    // State and derived values
    session,
    previousSession,
    roomStates,
    room,
    roomSummaries,
    isVoter,
    phase,
    canVote,
    task,
    duration,
    seconds,
    participants,
    readyCount,
    result,
    selected,
    submitted,
    announcement,
    time: timer.time,
    running: timer.running,
    // Session and round actions
    joinRoom,
    leaveRoom,
    toggleTimer,
    stopTimer: timer.stop,
    selectVote,
    clearVote,
    submitVote,
    saveSettings,
    resetRound,
    finishRound,
    closeRound,
  }
})
