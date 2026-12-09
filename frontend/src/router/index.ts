import { createRouter, createWebHistory, type RouterHistory } from 'vue-router'
import type { Pinia } from 'pinia'
import LobbyPage from '../pages/lobby/LobbyPage.vue'
import RoomPage from '../pages/room/RoomPage.vue'
import { useRoundStore } from '../stores/round.js'

export function createAppRouter(
  pinia: Pinia,
  history: RouterHistory = createWebHistory(import.meta.env.BASE_URL),
) {
  const router = createRouter({
    history,
    routes: [
      { path: '/', name: 'lobby', component: LobbyPage },
      { path: '/room/:roomId', name: 'room', component: RoomPage },
      { path: '/:pathMatch(.*)*', redirect: { name: 'lobby' } },
    ],
  })
  const round = useRoundStore(pinia)

  router.beforeEach((to) => {
    if (to.name === 'room' && round.session?.roomId !== to.params.roomId) {
      return { name: 'lobby', replace: true }
    }
  })

  router.afterEach((to, _from, failure) => {
    if (!failure && (to.name === 'lobby' || to.name === 'ui-kit') && round.session) round.leaveRoom()
  })

  return router
}
