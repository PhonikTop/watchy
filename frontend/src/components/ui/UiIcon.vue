<script setup lang="ts">
import type { IconName } from './types'
defineProps<{ name: IconName }>()
</script>

<template>
  <svg aria-hidden="true"><use :href="`#i-${name}`" /></svg>
</template>
