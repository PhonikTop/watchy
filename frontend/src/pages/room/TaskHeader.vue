<script setup lang="ts">
import { UiBadge, UiButton, UiIcon, UiPanel, UiTimer } from '../../components/ui'
import banner from '../../assets/banner.webp'
import { phaseLabels, type RoundPhase } from '../../domain/round'
defineProps<{ roomName: string; task: string; time: string; running: boolean; readonly?: boolean; phase: RoundPhase }>()
defineEmits<{ 'toggle-timer': []; settings: [] }>()
</script>

<template>
  <UiPanel class="topbar grid items-center" as="header">
    <div class="task flex items-center min-w-0">
      <div class="task-emblem" aria-hidden="true">
        <img :src="banner" alt="">
      </div>
      <div class="task-copy min-w-0">
        <div class="task-heading flex items-center flex-wrap gap-[8px]">
          <h1>{{ roomName }}</h1>
          <UiBadge :tone="phase === 'active' ? 'success' : phase === 'completed' ? 'gold' : 'neutral'">{{ phaseLabels[phase] }}</UiBadge>
        </div>
        <p id="task-description">{{ task }}</p>
      </div>
    </div>
    <div class="timer-panel flex items-center gap-[8px]">
      <UiTimer
        :time="time"
        :running="running"
        :interactive="!readonly && phase === 'active'"
        value-id="time"
        :id="!readonly && phase === 'active' ? 'timer-button' : undefined"
        @toggle="$emit('toggle-timer')"
      />
      <UiButton
        v-if="!readonly && phase !== 'completed'"
        id="settings-button"
        class="settings"
        type="button"
        aria-label="Настройки раунда"
        title="Настройки раунда"
        @click="$emit('settings')"
        variant="icon"
      >
        <UiIcon name="gear" />
      </UiButton>
    </div>
  </UiPanel>
</template>

<style scoped>
.topbar {
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 16px;
  padding: 18px 20px;
}

.task {
  gap: 14px;
}

.task-emblem {
  width: 46px;
  height: 46px;
  flex: 0 0 46px;
  display: grid;
  place-items: center;
  color: var(--gold);
  border: 1px solid #927048;
  border-radius: 10px;
  background: #493320;
}

.task-emblem svg {
  width: 34px;
  height: 30px;
}

.task-heading h1 {
  font-size: clamp(1.15rem, 2.4vw, 1.55rem);
  overflow-wrap: anywhere;
}

#task-description {
  margin-top: 8px;
  font-size: 1rem;
  color: #f1e2cd;
  overflow-wrap: anywhere;
}

.timer-panel {
  justify-self: end;
}

@media (max-width: 740px) {
  .topbar {
    grid-template-columns: minmax(0, 1fr);
    padding: 10px 12px;
    gap: 6px;
  }
  .timer-panel {
    justify-self: stretch;
    padding-top: 8px;
    border-top: 1px solid #72543b70;
  }
  #task-description { margin-top: 5px; font-size: .9rem; }
}

@media (max-width: 400px) {
  .task-emblem {
    display: none;
  }
}
.task-emblem { background: none; border: 0; box-shadow: none; border-radius: 0; }
.task-emblem img { width: 46px; height: 46px; max-height: 46px; object-fit: contain; filter: drop-shadow(2px 3px 3px #000b); }
</style>
