<script setup lang="ts" generic="T extends string">
const model = defineModel<T>({ required: true })
defineProps<{ value: T; name: string; disabled?: boolean }>()
</script>

<template>
  <label class="ui-choice flex items-center" :class="{ chosen: model === value }">
    <input v-model="model" type="radio" :name="name" :value="value" :disabled="disabled" class="sr-only">
    <slot />
    <span class="choice-indicator" aria-hidden="true"></span>
  </label>
</template>

<style scoped>
:where(.ui-choice) {
  gap: 10px;
  padding: 13px 12px;
  min-width: 0;
  border: 1px solid #69513c;
  border-radius: 7px;
  background: linear-gradient(125deg,#4e342347,#140c09a0);
  box-shadow: inset 0 0 0 2px #22140e,0 3px 5px #0005;
  cursor: pointer;
  transition: border-color .2s, background .2s;
}
:where(.ui-choice.chosen) {
  border-color: #c3a06a;
  background: linear-gradient(120deg,#56357388,#311c3699 80%);
}
:where(.ui-choice):has(input:focus-visible) { outline: 2px solid var(--gold); outline-offset: 3px; }
:where(.ui-choice):has(input:disabled) { opacity: .5; cursor: not-allowed; }
@media (hover: hover) { :where(.ui-choice):hover:not(:has(input:disabled)) { border-color: var(--gold); } }
</style>
