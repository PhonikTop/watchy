<script setup lang="ts">
import { UiAvatar, UiButton, UiDialog, UiIcon, UiValue } from '../../components/ui'
import { ref } from 'vue'
import { participantAvatars } from '../../data/participantAvatars'
import type { Participant, RoundPhase } from '../../domain/round'

defineProps<{
  participants: Participant[]
  phase: RoundPhase
  selfId?: number
  observerName?: string
}>()

const dialog = ref<InstanceType<typeof UiDialog> | null>(null)
function open() {
  dialog.value?.open()
}
function close() {
  dialog.value?.close()
}
defineExpose({ open })
</script>

<template>
  <UiDialog
    ref="dialog"
    class="participants-dialog"
    aria-labelledby="all-participants-heading"
    dismiss-on-backdrop
  >
    <header class="dialog-heading">
      <div>
        <h2 id="all-participants-heading">Все участники</h2>
        <p>{{ participants.length }} — голосующие<span v-if="observerName"> · 1 — наблюдатель</span></p>
      </div>
      <UiButton
        type="button"
        aria-label="Закрыть список участников"
        autofocus
        @click="close"
        variant="icon"
      >×</UiButton>
    </header>
    <ul class="roster" aria-label="Состав совета" tabindex="0">
      <li
        v-for="person in participants"
        :key="person.id"
        class="member"
        :class="{ self: person.id === selfId }"
      >
        <UiAvatar :src="participantAvatars[person.id % participantAvatars.length]" class="avatar" />
        <div class="member-copy">
          <span class="member-name">
            {{ person.name }}<small v-if="person.id === selfId"> · вы</small>
          </span>
          <span class="member-role">Голосующий</span>
          <span class="member-state" :class="{ ready: person.ready }">
            {{ person.ready ? 'Голос отправлен' : phase === 'completed' ? 'Не проголосовал' : 'Ожидает' }}
          </span>
        </div>
        <UiValue
          v-if="phase === 'completed' && person.ready && person.vote !== null"
          class="peer-vote"
          role="img"
          :aria-label="`Оценка ${person.vote}`"
        >{{ person.vote }}</UiValue>
      </li>
      <li v-if="observerName" class="member self">
        <div class="observer-emblem" aria-hidden="true">
          <UiIcon name="eye" />
        </div>
        <div class="member-copy">
          <span class="member-name">{{ observerName }}<small> · вы</small></span>
          <span class="member-role">Наблюдатель</span>
          <span class="member-state">Не участвует в голосовании</span>
        </div>
      </li>
    </ul>
    <p v-if="!participants.length && !observerName" class="empty">В комнате пока нет участников.</p>
    <UiButton class="close-list" type="button" @click="close" variant="secondary">Закрыть</UiButton>
  </UiDialog>
</template>

<style scoped>
.participants-dialog {
  position: fixed;
  inset: 0;
  width: min(440px, calc(100% - 28px));
  max-height: min(82dvh, 680px);
  margin: auto;
  padding: 16px;
  color: var(--ink);
  overflow: hidden;
}

.participants-dialog[open] {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.participants-dialog::backdrop {
  background: #0a0604bc;
  backdrop-filter: blur(5px);
}

.dialog-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid #735030;
}

.dialog-heading h2 {
  color: var(--gold);
  font-size: 1.28rem;
}

.dialog-heading p {
  color: var(--dim);
  font-size: .75rem;
  margin-top: 3px;
}

.roster {
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: #987047 #25180f;
  padding: 3px;
  margin: 0;
  list-style: none;
  display: grid;
  gap: 6px;
}

.member {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
  border: 1px solid #68472c;
  border-radius: 4px;
  background: linear-gradient(100deg,#5a3b2325,#100a0655);
}

.member.self {
  border-color: #9a774b;
  background: linear-gradient(120deg,#56357355,#311c3655);
}

.avatar, .observer-emblem {
  width: 42px;
  height: 42px;
  flex: 0 0 42px;
  object-fit: contain;
}

.observer-emblem {
  display: grid;
  place-items: center;
  color: var(--gold);
}

.observer-emblem svg {
  width: 26px;
  height: 26px;
}

.member-copy {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.member-name {
  font: 500 1rem/1.25 var(--serif);
  overflow-wrap: anywhere;
}

.member-name small {
  color: var(--gold);
  font-size: .72rem;
}

.member-role, .member-state {
  color: var(--dim);
  font-size: .72rem;
}

.member-state.ready {
  color: var(--success);
}

.peer-vote {
  min-width: 34px;
  min-height: 34px;
  padding: 3px;
  display: grid;
  place-items: center;
  border: 1px solid #a48558;
  border-radius: 4px;
  background: linear-gradient(135deg,#3c291b,#1d140e);
  color: #f0d5a9;
  font: 700 1rem/1 var(--serif);
}

.close-list {
  width: 100%;
  flex-shrink: 0;
}

.empty {
  color: var(--dim);
  font-size: .85rem;
}
</style>
