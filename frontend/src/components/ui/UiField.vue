<script setup lang="ts">
import { computed, useId } from 'vue'
const props = defineProps<{ id?: string; label: string; hint?: string; error?: string }>()
const generatedId = useId()
const fieldId = computed(() => props.id ?? generatedId)
const describedBy = computed(() => [props.hint ? `${fieldId.value}-hint` : '', props.error ? `${fieldId.value}-error` : ''].filter(Boolean).join(' ') || undefined)
</script>

<template>
  <div class="ui-field">
    <label :for="fieldId" class="field-label block">{{ label }}</label>
    <slot :id="fieldId" :describedBy="describedBy" :invalid="!!error" />
    <p v-if="hint" :id="`${fieldId}-hint`" class="muted field-message">{{ hint }}</p>
    <p v-if="error" :id="`${fieldId}-error`" class="form-error field-message" role="alert">{{ error }}</p>
  </div>
</template>

<style scoped>
.ui-field { min-width: 0; }
.field-message { margin-top: 6px; font-size: .75rem; }
</style>
