<script setup lang="ts">
import { UiBadge, UiChoice, UiCount, UiPanel } from '../../components/ui'
import { phaseLabels } from '../../domain/round'
import type { RoomId, RoomSummary } from '../../domain/rooms'

defineProps<{ rooms: RoomSummary[] }>()
const roomId = defineModel<RoomId>({ required: true })
</script>

<template>
  <UiPanel class="lobby-rooms" aria-labelledby="rooms-heading">
    <div class="section-heading flex-between gap-[8px]">
      <h2 id="rooms-heading">Выбор комнаты</h2>
      <UiCount>{{ rooms.length }}</UiCount>
    </div>
    <p class="lobby-help">Выберите команду, чтобы продолжить.</p>
    <fieldset class="room-options grid gap-[12px]">
      <legend class="sr-only">Комната</legend>
      <UiChoice
        v-for="item in rooms"
        :key="item.id"
        v-model="roomId"
        class="room-choice"
        name="room"
        :value="item.id"
      >
        <span class="room-copy grid flex-1 min-w-0">
          <strong class="room-name">{{ item.name }}</strong>
          <span class="room-task">{{ item.task }}</span>
          <span class="room-meta flex items-center flex-wrap gap-[8px]">
            <UiBadge :tone="item.phase === 'active' ? 'success' : item.phase === 'completed' ? 'gold' : 'neutral'">{{ phaseLabels[item.phase] }}</UiBadge>
            <span>{{ item.count }} участ.</span>
            <span v-if="item.phase === 'active'">· {{ item.ready }} / {{ item.count }} голосов</span>
            <span v-if="item.phase === 'completed'" class="room-final">· Медиана: <strong>{{ item.result }}</strong></span>
          </span>
        </span>
      </UiChoice>
    </fieldset>
  </UiPanel>
</template>

<style scoped>
.lobby-rooms {
  padding: clamp(18px, 2.6vw, 28px);
}

.section-heading {
  margin-bottom: 6px;
}

.room-options {
  margin-top: 20px;
}

.room-choice {
  gap: 14px;
  padding: 14px;
}

.room-choice.chosen {
  box-shadow: inset 0 0 0 2px #2b1920,0 0 12px #aa65c32b;
}

.room-copy {
  gap: 5px;
}

.room-name {
  font-family: var(--serif);
  font-size: 1.075rem;
  color: var(--ink);
}

.room-task {
  font-size: .875rem;
  line-height: 1.45;
  overflow-wrap: anywhere;
}

.room-meta, .room-final {
  font-size: .75rem;
  color: var(--dim);
}

.room-meta {
  margin-top: 4px;
}

.room-final strong {
  color: var(--gold);
}
.section-heading { padding-bottom: 10px; border-bottom: 1px solid #735030; box-shadow: 0 1px #1c100a; }
.section-heading h2 { color: #f0d7af; }
.room-name { font-weight: 500; color: #f0d7af; }
</style>
