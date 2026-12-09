import { createPinia } from 'pinia'
import { createMemoryHistory } from 'vue-router'
import { describe, expect, it } from 'vitest'
import { createAppRouter } from '../src/router'
import { useRoundStore } from '../src/stores/round'

function setup() {
  const pinia = createPinia()
  return { router: createAppRouter(pinia, createMemoryHistory()), round: useRoundStore(pinia) }
}

describe('room routing', () => {
  it('redirects direct entry without a session', async () => {
    const { router } = setup()
    await router.push('/room/frontend')
    expect(router.currentRoute.value.name).toBe('lobby')
  })

  it('opens the selected room and cleans up on return', async () => {
    const { router, round } = setup()
    await router.push('/')
    const session = { roomId: 'frontend', nickname: 'Raven', role: 'voter' } as const
    expect(round.joinRoom(session)).toBe(true)
    await router.push('/room/frontend')
    expect(router.currentRoute.value.name).toBe('room')
    round.toggleTimer()
    await router.push('/')
    expect(round.session).toBeNull()
    expect(round.running).toBe(false)
    expect(round.previousSession).toEqual(session)
  })

  it('opens the UI catalog without a game session', async () => {
    const { router, round } = setup()
    await router.push('/ui')
    expect(router.currentRoute.value.name).toBe('ui-kit')
    expect(round.session).toBeNull()
  })

  it('rejects a different room and unknown paths', async () => {
    const { router, round } = setup()
    await router.push('/')
    round.joinRoom({ roomId: 'frontend', nickname: 'Raven', role: 'observer' })
    await router.push('/room/backend')
    expect(router.currentRoute.value.name).toBe('lobby')
    await router.push('/unknown')
    expect(router.currentRoute.value.name).toBe('lobby')
  })
})
