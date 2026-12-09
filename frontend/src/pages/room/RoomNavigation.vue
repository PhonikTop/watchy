<script setup lang="ts">
import { UiButton, UiIcon } from '../../components/ui'
defineEmits<{ leave: [] }>()
</script>

<template>
  <nav class="room-return" aria-label="Навигация по комнатам">
    <UiButton class="leave-room" type="button" aria-label="К комнатам" @click="$emit('leave')" variant="secondary">
      <span class="return-emblem" aria-hidden="true">
        <UiIcon name="arrow-left" />
      </span>
      <span class="return-label" aria-hidden="true">К комнатам</span>
    </UiButton>
  </nav>
</template>

<style scoped>
.room-return {
  position: fixed;
  z-index: 10;
  left: max(12px, env(safe-area-inset-left));
  bottom: calc(16px + env(safe-area-inset-bottom));
}

.leave-room {
  display: flex;
  justify-content: flex-start;
  gap: 0;
  width: 50px;
  height: 50px;
  padding: 2px;
  border-radius: 25px;
  border: 2px solid #b08a52;
  background: radial-gradient(ellipse at 35% 20%, #563b26, #25160e 75%);
  box-shadow: inset 0 0 0 2px #21140d, inset 0 0 0 4px #795334, 0 4px 9px #000b;
  overflow: hidden;
  white-space: nowrap;
  transition: width .24s ease, border-color .18s;
  color: var(--gold);
}
.return-emblem {
  display: grid;
  place-items: center;
  flex: 0 0 42px;
  height: 42px;
}
.return-emblem svg { width: 22px; height: 22px; }
.return-label {
  opacity: 0;
  padding-right: 12px;
  font: 600 .95rem/1 var(--serif);
  transition: opacity .16s ease;
}
.leave-room:focus-visible { width: 164px; }
.leave-room:focus-visible .return-label { opacity: 1; }
@media (hover: hover) and (pointer: fine) {
  .leave-room:hover { width: 164px; border-color: #e0bf85; }
  .leave-room:hover .return-label { opacity: 1; }
}
/* The return control must never obscure the hand or voting actions on compact screens. */
@media (max-width: 1024px), (max-width: 1366px) and (hover: none) and (pointer: coarse) {
  .room-return { position: static; justify-self: start; }
  .leave-room:focus-visible { width: 50px; }
  .leave-room:focus-visible .return-label { opacity: 0; }
}
</style>
