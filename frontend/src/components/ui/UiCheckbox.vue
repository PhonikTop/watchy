<script setup lang="ts">
const model = defineModel<boolean>({ required: true })
defineProps<{ disabled?: boolean; name?: string }>()
</script>

<template>
  <label class="ui-checkbox">
    <input v-model="model" type="checkbox" :disabled="disabled" :name="name">
    <span><slot /></span>
  </label>
</template>

<style scoped>
.ui-checkbox { display: flex; align-items: center; gap: 10px; min-height: 44px; cursor: pointer; }
.ui-checkbox input {
  width: 19px;
  height: 19px;
  min-height: 0;
  flex: 0 0 19px;
  margin: 0;
  padding: 0;
  background: revert;
  border: revert;
  border-radius: revert;
  box-shadow: none;
  accent-color: var(--gold);
}
.ui-checkbox:has(input:disabled) { opacity: .5; cursor: not-allowed; }
</style>
