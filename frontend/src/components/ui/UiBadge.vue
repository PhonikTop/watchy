<script setup lang="ts">
withDefaults(defineProps<{ tone?: 'neutral' | 'success' | 'gold' }>(), { tone: 'neutral' })
</script>

<template>
  <span class="round-phase" :data-phase="tone === 'success' ? 'active' : tone === 'gold' ? 'completed' : 'idle'"><slot /></span>
</template>
