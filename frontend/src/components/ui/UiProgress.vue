<script setup lang="ts">
import { computed } from 'vue'
const props = withDefaults(defineProps<{ value: number; max?: number; label: string; tone?: 'success' | 'magic' }>(), { max: 100, tone: 'success' })
const maximum = computed(() => Number.isFinite(props.max) && props.max > 0 ? props.max : 100)
const current = computed(() => Number.isFinite(props.value) ? Math.min(maximum.value, Math.max(0, props.value)) : 0)
</script>

<template>
  <div class="progress-track ui-progress" :data-tone="tone" role="progressbar" :aria-label="label" :aria-valuemin="0" :aria-valuemax="maximum" :aria-valuenow="current">
    <div :style="{ width: `${current / maximum * 100}%` }"></div>
  </div>
</template>

<style scoped>
.ui-progress[data-tone='magic'] > div { background: linear-gradient(90deg, #8151a5, #d6b3ef); box-shadow: 0 0 7px #c69be9; transition: width .25s ease; }
</style>
