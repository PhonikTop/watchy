<script setup lang="ts">
import { UiAvatar, UiIcon } from '../../components/ui'
import { computed, ref } from 'vue'
import type { Participant, RoundPhase } from '../../domain/round'
import { participantAvatars } from '../../data/participantAvatars'
import ParticipantsDialog from './ParticipantsDialog.vue'

const props = defineProps<{
  participants: Participant[]
  phase: RoundPhase
  selfId?: number
  observerName?: string
}>()
const voted = computed(() => props.participants.filter((person) => person.ready))
const roster = ref<InstanceType<typeof ParticipantsDialog> | null>(null)
</script>

<template>
  <section class="mobile-participants min-w-0" aria-label="Проголосовавшие участники">
    <div class="voters-heading">
      <h2><span class="tablet-heading">Совет</span><span class="phone-heading">Проголосовали</span></h2>
      <span class="voters-count">{{ voted.length }} / {{ participants.length }} проголосовали</span>
    </div>
    <div class="voters-row">
      <div
        class="voters-scroll"
        role="region"
        :tabindex="voted.length ? 0 : undefined"
        aria-label="Проголосовавшие"
      >
        <p v-if="!voted.length" class="empty">Пока никто не проголосовал</p>
        <TransitionGroup name="voter" tag="ul" class="voters-list">
          <li
            v-for="person in voted"
            :key="person.id"
            class="voter"
            :class="{ self: person.id === selfId }"
          >
            <div class="emblem">
              <UiAvatar :src="participantAvatars[person.id % participantAvatars.length]" />
              <span
                v-if="phase === 'completed' && person.vote !== null"
                class="vote-mark"
                role="img"
                :aria-label="`Оценка ${person.vote}`"
              >{{ person.vote }}</span>
              <span v-else class="ready-mark" role="img" aria-label="Голос отправлен">✓</span>
            </div>
            <span class="voter-name" :title="person.name">{{ person.id === selfId ? 'Вы' : person.name }}</span>
          </li>
        </TransitionGroup>
      </div>
      <button class="all-members" type="button" aria-haspopup="dialog" @click="roster?.open()">
        <span class="all-emblem" aria-hidden="true">
          <UiIcon name="users" />
        </span>
        <span>Все участники</span>
      </button>
    </div>
    <ParticipantsDialog
      ref="roster"
      :participants="participants"
      :phase="phase"
      :self-id="selfId"
      :observer-name="observerName"
    />
  </section>
</template>

<style scoped>
.mobile-participants {
  padding: 0 3px;
}

.voters-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 5px;
}

.voters-heading h2 {
  font-size: 1.1rem;
  color: var(--gold);
}

.voters-heading > span {
  font-size: .7rem;
  color: var(--dim);
}

.voters-row {
  display: flex;
  align-items: stretch;
  gap: 8px;
  min-height: 70px;
}

.voters-scroll {
  min-width: 0;
  flex: 1;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: thin;
  scrollbar-color: #987047 #25180f;
  padding: 2px 2px 4px;
}

.voters-list {
  display: flex;
  align-items: flex-start;
  gap: 5px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.voter {
  flex: 0 0 57px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
}

.emblem {
  width: 47px;
  height: 47px;
  position: relative;
  filter: drop-shadow(0 0 5px #c58e6940);
}

.emblem img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.voter.self .emblem {
  filter: drop-shadow(0 0 5px #cda4f8);
}

.ready-mark, .vote-mark {
  position: absolute;
  right: -2px;
  bottom: -1px;
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  border: 1px solid #9dbd78;
  background: #2b3820;
  color: #d3edb8;
  border-radius: 50%;
  font: 700 .7rem/1 system-ui,sans-serif;
  box-shadow: 0 2px 4px #000b;
}

.vote-mark {
  border-color: #c5a06b;
  background: #362318;
  color: #f0d5a9;
  font-family: var(--serif);
  border-radius: 3px;
  min-width: 22px;
  padding-inline: 2px;
}

.voter-name {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--ink);
  font: 500 .72rem/1.3 var(--serif);
}

.empty {
  display: flex;
  align-items: center;
  height: 58px;
  color: var(--dim);
  font-size: .78rem;
}

.all-members {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  flex: 0 0 76px;
  padding: 0 2px;
  min-height: 66px;
  border: 0;
  background: none;
  color: var(--gold);
  font: 500 .69rem/1.1 var(--serif);
  text-align: center;
  border-left: 1px solid #74533488;
}

.all-emblem {
  width: 44px;
  height: 44px;
  border: 2px solid #b08a52;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: radial-gradient(ellipse at 35% 20%,#563b26,#25160e 75%);
  box-shadow: inset 0 0 0 2px #21140d,inset 0 0 0 4px #795334,0 3px 6px #0008;
}

.all-emblem svg {
  width: 22px;
  height: 22px;
}

.voter-enter-active, .voter-leave-active {
  transition: opacity .22s ease, transform .22s ease;
}

.voter-enter-from, .voter-leave-to {
  opacity: 0;
  transform: translateY(6px);
}

@media (prefers-reduced-motion: reduce) {
  .voter-enter-active, .voter-leave-active {
    transition: none;
  }
}
.phone-heading { display: none; }

@media (max-width: 740px) {
  .mobile-participants { padding: 0 3px; }
  .tablet-heading, .voters-heading > .voters-count { display: none; }
  .phone-heading { display: inline; }
  .voters-heading h2 { font-size: 1rem; }
  .voter-name { font-size: .8rem; }
  .empty { font-size: .875rem; color: #ead6b4; }
  .all-members { font-size: .78rem; flex-basis: 86px; }
}
</style>
