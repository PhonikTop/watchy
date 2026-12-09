<script setup lang="ts" generic="T extends string | number">
import { ref } from 'vue'
withDefaults(defineProps<{ type?: 'text' | 'number' | 'email' | 'password' | 'search' | 'tel' | 'url' }>(), { type: 'text' })
const model = defineModel<T>({ required: true })
const input = ref<HTMLInputElement | null>(null)
defineExpose({
  focus: () => input.value?.focus(),
  reportValidity: () => input.value?.reportValidity(),
  setCustomValidity: (message: string) => input.value?.setCustomValidity(message),
})
</script>

<template>
  <input ref="input" v-model="model" :type="type">
</template>

<style scoped>
input:disabled { opacity: .6; cursor: not-allowed; }
</style>
