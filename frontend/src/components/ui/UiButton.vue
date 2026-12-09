<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'icon'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}>(), { variant: 'secondary', type: 'button' })
</script>

<template>
  <button :class="variant === 'icon' ? 'icon-button' : variant" :type="type" :disabled="disabled">
    <slot />
  </button>
</template>
