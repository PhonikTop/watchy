<script setup lang="ts">
import UiIcon from './UiIcon.vue'
withDefaults(defineProps<{
  time: string
  running?: boolean
  interactive?: boolean
  valueId?: string
  caption?: string
}>(), { interactive: false, running: false })
defineEmits<{ toggle: [] }>()
</script>

<template>
  <component
    :is="interactive ? 'button' : 'div'"
    class="timer flex items-center"
    :class="{ 'text-left': interactive, 'timer-readonly': !interactive, running: interactive && running }"
    :type="interactive ? 'button' : undefined"
    :aria-label="interactive ? (running ? 'Приостановить таймер' : 'Запустить таймер') : undefined"
    :aria-pressed="interactive ? running : undefined"
    @click="interactive && $emit('toggle')"
  >
    <UiIcon name="hourglass" class="timer-icon" />
    <span class="timer-copy">
      <span class="timer-caption block">{{ caption ?? (interactive ? (running ? 'На паузу' : 'Запустить таймер') : 'Таймер раунда') }}</span>
      <span :id="valueId" class="time block">{{ time }}</span>
    </span>
    <span v-if="interactive" class="timer-control" aria-hidden="true">{{ running ? 'Ⅱ' : '▶' }}</span>
  </component>
</template>

<style scoped>
.timer {
  gap: 9px;
  padding: 8px 11px;
  background: #1e1712;
  border: 1px solid #795d43;
  border-radius: 9px;
  min-height: 58px;
  white-space: nowrap;
}

button.timer:hover {
  border-color: var(--gold);
}

.timer.running {
  border-color: #7b9a62;
}

.timer.running .timer-icon {
  animation: timer-breathe 1.5s ease-in-out infinite alternate;
  color: var(--success);
}

.timer-icon {
  width: 25px;
  height: 27px;
  color: var(--gold);
  flex-shrink: 0;
}

.timer-caption {
  color: var(--dim);
  font-size: .7rem;
}

.time {
  font-size: 1.45rem;
  line-height: 1.15;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}

.timer-control {
  color: var(--gold);
  font-size: .8rem;
  margin-left: 3px;
}

@media (max-width: 740px) {
  .timer { flex: 1; min-height: 44px; padding-block: 4px; }
  .timer-control { margin-left: auto; }
}
.timer { background: linear-gradient(135deg,#342318,#1b110d); border-radius: 6px; box-shadow: inset 0 0 0 2px #25170e; }
.time { font-family: var(--serif); color: #e6bb7d; font-weight: 500; }
</style>
