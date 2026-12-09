<script setup lang="ts">
import banner from '../../assets/banner.webp'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useRoundStore } from '../../stores/round'
import { joinSchema, type RoomId, type Role } from '../../domain/rooms'
import RoomPicker from './RoomPicker.vue'
import JoinForm from './JoinForm.vue'
const round = useRoundStore()
const router = useRouter()
const previous = round.previousSession
const roomId = ref<RoomId>(previous?.roomId ?? 'frontend')
const nickname = ref(previous?.nickname ?? '')
const role = ref<Role>(previous?.role ?? 'voter')
const error = ref('')
function join() {
  const parsed = joinSchema.safeParse({
    roomId: roomId.value,
    nickname: nickname.value,
    role: role.value,
  })
  if (!parsed.success) {
    error.value = parsed.error.issues[0]?.message ?? 'Проверьте данные'
    return
  }
  error.value = ''
  if (round.joinRoom(parsed.data)) {
    void router.push({ name: 'room', params: { roomId: parsed.data.roomId } })
  }
}
</script>

<template>
  <main class="lobby-shell relative z-1">
    <header class="lobby-heading text-center">
      <div class="brand-mark" aria-hidden="true">
        <img :src="banner" alt="">
      </div>
      <p class="eyebrow">PLANNING POKER</p>
      <h1>Зал совета</h1>
    </header>
    <form class="lobby-grid grid" @submit.prevent="join">
      <RoomPicker v-model="roomId" :rooms="round.roomSummaries" />
      <JoinForm
        v-model:nickname="nickname"
        v-model:role="role"
        :error="error"
        :focus-nickname="!!previous"
        @clear-error="error = ''"
      />
    </form>
    <footer class="lobby-footer text-center">✧ &nbsp; Вместе к точной оценке &nbsp; ✧</footer>
  </main>
</template>

<style scoped>
.lobby-shell {
  width: min(100% - 48px, 1000px);
  margin: 0 auto;
  padding: clamp(28px, 5vh, 64px) 0 32px;
}

.lobby-heading {
  margin-bottom: 26px;
}

.brand-mark {
  display: grid;
  place-items: center;
  margin: 0 auto 12px;
  width: 64px;
  height: 64px;
  border: 1px solid #a68153;
  border-radius: 50%;
  color: var(--gold);
  background: radial-gradient(circle, #4b3420, #21150f);
  box-shadow: 0 0 24px #dfb47122;
}

.brand-mark svg {
  width: 44px;
  height: 40px;
}

.eyebrow {
  color: var(--gold);
  font-size: .75rem;
  font-weight: 750;
  letter-spacing: .23em;
  margin-bottom: 6px;
}

.lobby-heading h1 {
  font-size: clamp(2.2rem, 5vw, 3.6rem);
  text-shadow: 0 3px 16px #000a;
}

.lobby-subtitle {
  color: #e2cfb6;
  margin-top: 10px;
  font-size: 1rem;
  text-shadow: 0 2px 8px #000;
}

.lobby-grid {
  grid-template-columns: minmax(0, 1.18fr) minmax(0, 1fr);
  gap: 20px;
  align-items: stretch;
}

.lobby-footer {
  color: #c9b296;
  font-size: .8rem;
  margin-top: 18px;
  text-shadow: 0 2px 8px #000;
}

@media (max-width: 760px) {
  .lobby-shell {
    width: calc(100% - 32px);
    padding-top: 28px;
  }
  .lobby-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }
  .lobby-heading {
    margin-bottom: 24px;
  }
}
.brand-mark { background: none; border: 0; box-shadow: none; border-radius: 0; }
.brand-mark img { width: 64px; height: 64px; max-height: 64px; object-fit: contain; filter: drop-shadow(2px 3px 3px #000b); }
.lobby-heading h1 { color: #f2dfb9; font-weight: 500; }
.eyebrow { font-weight: 500; }
</style>
