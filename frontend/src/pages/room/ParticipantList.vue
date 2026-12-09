<script setup lang="ts">
import { UiAvatar, UiCount, UiPanel, UiValue } from '../../components/ui'
import type { Participant } from '../../domain/round'
import { participantAvatars as avatars } from '../../data/participantAvatars'
defineProps<{ participants: Participant[]; selfId?: number }>()
</script>

<template>
  <UiPanel class="participants min-w-0" aria-labelledby="participants-heading" as="aside">
    <div class="participants-header flex-between gap-[8px]">
      <h2 id="participants-heading">Участники</h2>
      <UiCount id="participant-count">{{ participants.length }}</UiCount>
    </div>
    <p class="lobby-help participants-caption">Статус голосования команды</p>
    <ul
      id="participant-list"
      class="participant-list grid list-none m-0 p-0"
      aria-label="Список участников"
      tabindex="0"
    >
      <li
        v-for="p in participants"
        :key="p.id"
        class="participant flex items-center min-w-0"
        :class="{ self: p.id === selfId }"
      >
        <UiAvatar class="avatar shrink-0" :src="avatars[p.id % avatars.length]" />
        <span class="participant-copy flex-1 min-w-0">
          <span class="participant-name block truncate" :title="p.name">{{ p.name }}<small v-if="p.id === selfId" class="self-label"> · вы</small></span>
          <span class="participant-state" :class="{ ready: p.ready }"><span class="status" aria-hidden="true"></span>{{ p.ready ? 'Голос отправлен' : 'Ожидает' }}</span>
        </span>
        <UiValue v-if="p.vote !== null" class="peer-vote shrink-0" :aria-label="`Оценка ${p.vote}`">{{ p.vote }}</UiValue>
        <UiValue v-else class="peer-vote peer-empty shrink-0" aria-hidden="true">—</UiValue>
      </li>
    </ul>
  </UiPanel>
</template>

<style scoped>
.participants {
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.participants-caption {
  font-size: .75rem;
  margin: 6px 0 16px;
}

.participant-list {
  gap: 6px;
  min-height: 0;
  overflow-y: auto;
  align-content: start;
  scrollbar-width: thin;
  scrollbar-color: #987047 #25180f;
  padding: 3px;
}

.participant {
  gap: 10px;
  border: 1px solid transparent;
  border-radius: 8px;
  padding: 9px 8px;
  background: #1a130e50;
}

.participant.self {
  border-color: #9a774b;
  background: #47322080;
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid #8c6c4b;
  object-fit: cover;
  background: #2e2118;
}

.participant-name {
  font-size: .875rem;
  font-weight: 600;
}

.self-label {
  font-size: .7rem;
  color: var(--gold);
  font-weight: 500;
}

.participant-state {
  display: flex;
  align-items: center;
  gap: 5px;
  color: var(--dim);
  font-size: .7rem;
  white-space: nowrap;
}

.participant-state.ready {
  color: var(--success);
}

.status {
  width: 7px;
  height: 7px;
  flex-shrink: 0;
  border-radius: 50%;
  background: currentColor;
}

.peer-vote {
  width: 32px;
  min-height: 32px;
  display: grid;
  place-items: center;
  border: 1px solid #a48558;
  border-radius: 6px;
  background: #493521;
  color: #f0d5a9;
  font: 700 1rem/1 var(--serif);
}

.peer-empty {
  border-color: #594735;
  background: #2b2118;
  color: var(--dim);
}

@media (max-width: 740px) {
  .participants {
    padding: 16px;
  }
  .participant-list {
    max-height: 256px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 500px) {
  .participant-list {
    grid-template-columns: minmax(0, 1fr);
  }
}
.participants-header { padding-bottom: 10px; border-bottom: 1px solid #735030; }
.participant { background: linear-gradient(100deg,#5a3b2325,#100a0655); border-color: #5c3d26; border-radius: 6px; box-shadow: inset 0 1px #b18c4f13; }
.participant.self { background: linear-gradient(120deg,#56357355,#311c3655); }
.avatar { border: 0; border-radius: 0; background: none; object-fit: contain; mix-blend-mode: lighten; }
.participant-name { font-family: var(--serif); font-size: 1rem; font-weight: 500; }
.peer-vote { background: linear-gradient(135deg,#3c291b,#1d140e); box-shadow: inset 0 0 0 2px #28190f; border-radius: 4px; }
</style>
