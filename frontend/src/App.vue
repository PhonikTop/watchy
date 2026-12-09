<script setup lang="ts">
import { onUnmounted } from 'vue'
import { RouterView } from 'vue-router'
import { useRoundStore } from './stores/round'
import AmbientEffects from './components/AmbientEffects.vue'
import UiIconSymbols from './components/ui/UiIconSymbols.vue'

const round = useRoundStore()
onUnmounted(() => round.stopTimer())
</script>

<template>
  <UiIconSymbols />
  <AmbientEffects />
  <RouterView />
</template>
