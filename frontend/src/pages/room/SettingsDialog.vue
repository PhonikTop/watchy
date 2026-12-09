<script setup lang="ts">
import { UiButton, UiDialog, UiFieldLabel, UiInput, UiTextarea } from '../../components/ui'
import { ref } from 'vue'
import { durationSchema, settingsSchema, type RoundSettings } from '../../domain/settings'
const props = defineProps<{ task: string; duration: number }>()
const emit = defineEmits<{ save: [settings: RoundSettings]; reset: [duration: number] }>()
const dialog = ref<InstanceType<typeof UiDialog> | null>(null)
const taskInput = ref<InstanceType<typeof UiTextarea> | null>(null)
const durationInput = ref<{ reportValidity: () => boolean | undefined } | null>(null)
const taskDraft = ref('')
const durationDraft = ref<number | string>(props.duration)
function open() {
  taskDraft.value = props.task
  durationDraft.value = props.duration
  taskInput.value?.setCustomValidity('')
  dialog.value?.open()
}
function close() {
  dialog.value?.close()
}
function clearTaskError() {
  taskInput.value?.setCustomValidity('')
}
function save() {
  const parsed = settingsSchema.safeParse({
    task: taskDraft.value,
    duration: Number(durationDraft.value),
  })
  if (!parsed.success) {
    if (parsed.error.flatten().fieldErrors.task) {
      taskInput.value?.setCustomValidity('Введите описание задачи (до 200 символов)')
      taskInput.value?.reportValidity()
    } else {
      durationInput.value?.reportValidity()
    }
    return
  }
  emit('save', parsed.data)
  close()
}
function reset() {
  const parsed = durationSchema.safeParse(Number(durationDraft.value))
  if (!parsed.success) {
    durationInput.value?.reportValidity()
    return
  }
  emit('reset', parsed.data)
  close()
}
defineExpose({ open })
</script>

<template>
  <UiDialog
    id="settings-dialog"
    ref="dialog"
    class="settings-dialog"
    aria-labelledby="settings-heading"
  >
    <form id="settings-form" class="grid min-w-0" @submit.prevent="save">
      <div class="dialog-heading flex-between gap-[10px]">
        <h2 id="settings-heading">Настройки раунда</h2>
        <UiButton
          id="close-settings"
          class="close"
          type="button"
          aria-label="Закрыть"
          @click="close"
          variant="icon"
        >×</UiButton>
      </div>
      <div class="dialog-field">
        <UiFieldLabel for="task-input">Описание задачи</UiFieldLabel>
        <UiTextarea
          id="task-input"
          ref="taskInput"
          v-model="taskDraft"
          @input="clearTaskError"
          required
          rows="3"
          maxlength="200"
          autofocus
        />
      </div>
      <div class="dialog-field">
        <UiFieldLabel for="duration">Таймер, секунды</UiFieldLabel>
        <UiInput
          id="duration"
          ref="durationInput"
          v-model="durationDraft"
          type="number"
          min="10"
          max="3600"
          required
        />
        <p class="lobby-help duration-help">От 10 до 3600 секунд.</p>
      </div>
      <div class="dialog-actions grid gap-[8px]">
        <UiButton id="reset-round" type="button" @click="reset" variant="secondary">Новый раунд</UiButton>
        <UiButton type="submit" variant="primary">Сохранить</UiButton>
      </div>
    </form>
  </UiDialog>
</template>

<style scoped>
.settings-dialog {
  position: fixed;
  inset: 0;
  width: min(480px, calc(100% - 32px));
  max-height: calc(100% - 32px);
  overflow-y: auto;
  margin: auto;
  padding: 24px;
  color: var(--ink);
  background: linear-gradient(140deg, #38291f, #231913);
}

.settings-dialog::backdrop {
  background: #080604b8;
  backdrop-filter: blur(5px);
}

#settings-form {
  gap: 18px;
}

.dialog-heading h2 {
  font-size: 1.35rem;
}

.close {
  font-size: 1.5rem;
}

.dialog-field textarea {
  display: block;
  resize: vertical;
  min-height: 88px;
}

.duration-help {
  margin-top: 6px;
  font-size: .75rem;
}

.dialog-actions {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-top: 1px solid #795a3c77;
  padding-top: 16px;
}

@media (max-width: 420px) {
  .settings-dialog {
    padding: 16px;
  }
  .dialog-actions {
    grid-template-columns: minmax(0, 1fr);
  }
}
.settings-dialog { background: radial-gradient(ellipse at 65% 25%,#52371c25,transparent 75%),url('../../assets/panel.webp') center / 100% 100% no-repeat; }
.dialog-heading { padding-bottom: 10px; border-bottom: 1px solid #735030; }
</style>
