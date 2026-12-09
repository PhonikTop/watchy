<script setup lang="ts">
import { ref } from 'vue'
const model = defineModel<string>({ required: true })
const input = ref<HTMLTextAreaElement | null>(null)
defineExpose({
  focus: () => input.value?.focus(),
  reportValidity: () => input.value?.reportValidity(),
  setCustomValidity: (message: string) => input.value?.setCustomValidity(message),
})
</script>

<template>
  <textarea ref="input" v-model="model" />
</template>

<style scoped>
textarea:disabled { opacity: .6; cursor: not-allowed; }
textarea[aria-invalid="true"] { border-color: var(--danger); }
</style>
