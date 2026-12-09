<script setup lang="ts">
import { ref } from 'vue'
const props = withDefaults(defineProps<{ dismissOnBackdrop?: boolean }>(), { dismissOnBackdrop: false })
const dialog = ref<HTMLDialogElement | null>(null)
function open() {
  if (dialog.value && !dialog.value.open) dialog.value.showModal()
}
function close() {
  if (dialog.value?.open) dialog.value.close()
}
function dismissBackdrop(event: MouseEvent) {
  if (!props.dismissOnBackdrop || event.target !== dialog.value || !dialog.value) return
  const bounds = dialog.value.getBoundingClientRect()
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) close()
}
defineExpose({ open, close })
</script>

<template>
  <dialog ref="dialog" class="frame ui-dialog" @click="dismissBackdrop">
    <slot :close="close" />
  </dialog>
</template>

<style scoped>
:where(.ui-dialog) {
  position: fixed;
  inset: 0;
  width: min(480px, calc(100% - 32px));
  max-height: calc(100% - 32px);
  overflow-y: auto;
  overscroll-behavior: contain;
  margin: auto;
  padding: 24px;
  color: var(--ink);
}
:where(.ui-dialog)::backdrop { background: #080604b8; backdrop-filter: blur(5px); }
@media (max-width: 420px) { :where(.ui-dialog) { padding: 16px; } }
</style>
