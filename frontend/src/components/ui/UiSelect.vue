<script setup lang="ts" generic="T extends string">
const model = defineModel<T>({ required: true })
</script>

<template>
  <select v-model="model" class="ui-select"><slot /></select>
</template>

<style scoped>
.ui-select {
  width: 100%;
  min-width: 0;
  min-height: 46px;
  padding: 10px 12px;
  border: 1px solid #806349;
  border-radius: 5px;
  background: var(--field);
  box-shadow: inset 0 2px 6px #0008;
  color: var(--ink);
  font: inherit;
}
.ui-select:disabled { opacity: .5; cursor: not-allowed; }
.ui-select[aria-invalid='true'] { border-color: var(--danger); }
</style>
