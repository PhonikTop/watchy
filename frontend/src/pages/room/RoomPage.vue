<script setup lang="ts">
import { ref } from 'vue'
import { useMediaQuery } from '@vueuse/core'
import { useRouter } from 'vue-router'
import { useRoundStore } from '../../stores/round'
import RoomNavigation from './RoomNavigation.vue'
import RoundStatePanel from './RoundStatePanel.vue'
import TaskHeader from './TaskHeader.vue'
import ParticipantList from './ParticipantList.vue'
import MobileParticipants from './MobileParticipants.vue'
import ResultBoard from './ResultBoard.vue'
import PhoneRoundSummary from './PhoneRoundSummary.vue'
import VotingPanel from './VotingPanel.vue'
import ObserverPanel from './ObserverPanel.vue'
import SettingsDialog from './SettingsDialog.vue'

const round = useRoundStore()
const isPhone = useMediaQuery('(max-width: 740px)')
const isCompact = useMediaQuery('(max-width: 1024px), (max-width: 1366px) and (hover: none) and (pointer: coarse)')
const settings = ref<InstanceType<typeof SettingsDialog> | null>(null)
const router = useRouter()
function leave() {
  void router.push({ name: 'lobby' })
}
</script>

<template>
  <main v-if="round.session" class="game-shell relative z-1 grid" :data-phase="round.phase">
    <TaskHeader
      :room-name="round.room?.name ?? 'Комната'"
      :task="round.task"
      :time="round.time"
      :running="round.running"
      :readonly="!round.isVoter"
      :phase="round.phase"
      @toggle-timer="round.toggleTimer"
      @settings="settings?.open()"
    />
    <section class="board grid" aria-label="Игровое поле">
      <div class="table-slot min-w-0">
        <PhoneRoundSummary
          v-if="isPhone"
          :result="round.result"
          :phase="round.phase"
          :ready-count="round.readyCount"
          :participant-count="round.participants.length"
        />
        <ResultBoard
          v-else
          :result="round.result"
          :phase="round.phase"
          :ready-count="round.readyCount"
          :participant-count="round.participants.length"
        />
      </div>
      <MobileParticipants
        v-if="isCompact"
        :participants="round.participants"
        :phase="round.phase"
        :self-id="round.isVoter ? 0 : undefined"
        :observer-name="!round.isVoter ? round.session.nickname : undefined"
      />
      <ParticipantList
        v-else
        :participants="round.participants"
        :self-id="round.isVoter ? 0 : undefined"
      />
      <div class="workspace min-w-0">
        <VotingPanel
          v-if="round.isVoter && round.phase === 'active'"
          :selected="round.selected"
          :submitted="round.submitted"
          :announcement="round.announcement"
          @select="round.selectVote"
          @clear="round.clearVote"
          @submit="round.submitVote"
          @finish="round.finishRound"
        />
        <RoundStatePanel
          v-else-if="round.isVoter"
          :phase="round.phase"
          @close="round.closeRound()"
          @restart="round.resetRound()"
        />
        <ObserverPanel
          v-else
          :phase="round.phase"
          :participants="round.participants"
          :ready-count="round.readyCount"
          :nickname="round.session.nickname"
          :conceal-votes="isCompact && round.phase !== 'completed'"
        />
      </div>
    </section>
    <RoomNavigation @leave="leave" />
    <SettingsDialog
      v-if="round.isVoter && round.phase !== 'completed'"
      ref="settings"
      :task="round.task"
      :duration="round.duration"
      @save="round.saveSettings"
      @reset="round.resetRound"
    />
  </main>
</template>

<style scoped>
.game-shell {
  width: min(100% - 64px, 1160px);
  margin: 0 auto;
  padding: 28px 0 calc(82px + env(safe-area-inset-bottom));
  gap: 16px;
  align-content: start;
}

.board {
  grid-template-columns: minmax(0, 1fr) minmax(255px, 300px);
  grid-template-areas: 'table participants' 'deck deck';
  align-items: stretch;
  gap: 16px;
}

.table-slot { grid-area: table; }
.workspace { grid-area: deck; }

/* The desktop-only participant list must not determine the shared row height. */
.board > .participants {
  grid-area: participants;
  contain: size;
  min-height: 0;
}

@media (max-width: 900px) {
  .game-shell { width: calc(100% - 40px); }
  .board { grid-template-columns: minmax(0, 1fr) minmax(220px, 250px); }
}

@media (max-width: 1024px), (max-width: 1366px) and (hover: none) and (pointer: coarse) {
  .game-shell {
    width: calc(100% - 28px);
    padding: 10px 0 calc(12px + env(safe-area-inset-bottom));
    gap: 10px;
  }
  .board {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: 'participants' 'table' 'deck';
    gap: 10px;
  }
  .board > .participants { grid-area: participants; }
  .board > .mobile-participants { grid-area: participants; }
}
@media (max-width: 740px) {
  .board { grid-template-areas: 'table' 'participants' 'deck'; gap: 12px; }
}
</style>
