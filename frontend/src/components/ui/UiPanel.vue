<script setup lang="ts">
withDefaults(defineProps<{ as?: 'section' | 'aside' | 'header' | 'div' | 'article' }>(), { as: 'section' })
</script>

<template>
  <component :is="as" class="frame"><slot /></component>
</template>
