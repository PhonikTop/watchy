<script setup lang="ts">
import { UiButton, UiChoice, UiFieldLabel, UiIcon, UiInput, UiPanel } from '../../components/ui'
import { onMounted, ref } from 'vue'
import type { Role } from '../../domain/rooms'

const props = defineProps<{ error: string; focusNickname?: boolean }>()
defineEmits<{ 'clear-error': [] }>()
const nickname = defineModel<string>('nickname', { required: true })
const role = defineModel<Role>('role', { required: true })
const nicknameInput = ref<{ focus: () => void } | null>(null)

onMounted(() => {
  if (props.focusNickname) nicknameInput.value?.focus()
})
</script>

<template>
  <UiPanel class="lobby-entry" aria-labelledby="join-heading">
    <div class="section-heading flex-between gap-[8px]">
      <h2 id="join-heading">Присоединиться</h2>
      <UiIcon name="rune" />
    </div>
    <p class="lobby-help intro">Представьтесь и выберите роль.</p>
    <UiFieldLabel for="nickname">Ваш никнейм</UiFieldLabel>
    <UiInput
      id="nickname"
      ref="nicknameInput"
      v-model="nickname"
      name="nickname"
      maxlength="24"
      placeholder="Например, Raven"
      autocomplete="nickname"
      required
      :aria-invalid="!!error"
      :aria-describedby="error ? 'join-error' : 'nickname-help'"
      @input="$emit('clear-error')"
    />
    <p id="nickname-help" class="lobby-help field-help">Так вас будут видеть в комнате.</p>
    <fieldset class="role-options grid gap-[9px]">
      <legend class="field-label">Выберите роль</legend>
      <UiChoice v-model="role" class="role-choice" name="role" value="voter">
        <UiIcon name="cards" />
        <span class="role-copy flex-1 min-w-0">
          <strong>Голосующий</strong>
          <small>Выбирает карты и участвует в оценке</small>
        </span>
      </UiChoice>
      <UiChoice v-model="role" class="role-choice" name="role" value="observer">
        <UiIcon name="eye" />
        <span class="role-copy flex-1 min-w-0">
          <strong>Наблюдатель</strong>
          <small>Следит за голосованием и результатами</small>
        </span>
      </UiChoice>
    </fieldset>
    <p v-if="error" id="join-error" class="form-error" role="alert">{{ error }}</p>
    <UiButton class="enter-room w-full" type="submit" variant="primary">Войти в комнату <span aria-hidden="true">→</span></UiButton>
    <p class="lobby-help lobby-footnote text-center">Роль можно изменить, вернувшись в зал совета.</p>
  </UiPanel>
</template>

<style scoped>
.lobby-entry {
  display: flex;
  flex-direction: column;
  padding: clamp(18px, 2.6vw, 28px);
}

.section-heading {
  margin-bottom: 6px;
}

.section-heading svg {
  width: 28px;
  height: 24px;
  color: var(--gold);
}

.intro {
  margin-bottom: 20px;
}

.field-help {
  margin-top: 6px;
  font-size: .75rem;
}

.role-options {
  margin: 22px 0 24px;
}


.role-choice > svg {
  flex: 0 0 25px;
  width: 25px;
  height: 25px;
  color: var(--gold);
}

.role-copy strong, .role-copy small {
  display: block;
}

.role-copy strong {
  font-size: .9rem;
}

.role-copy small {
  margin-top: 3px;
  color: var(--dim);
  font-size: .75rem;
  line-height: 1.4;
}

.form-error {
  margin: 0 0 12px;
}

.enter-room {
  margin-top: auto;
  min-height: 48px;
}

.lobby-footnote {
  margin-top: 12px;
  font-size: .75rem;
}
.section-heading { padding-bottom: 10px; border-bottom: 1px solid #735030; box-shadow: 0 1px #1c100a; }
.section-heading h2 { color: #f0d7af; }
.role-copy strong { font-family: var(--serif); font-size: 1.05rem; font-weight: 500; color: #f0d7af; }
</style>
