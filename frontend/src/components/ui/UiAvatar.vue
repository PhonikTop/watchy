<script setup lang="ts">
withDefaults(defineProps<{ src: string; alt?: string }>(), { alt: '' })
</script>

<template>
  <img class="ui-avatar" :src="src" :alt="alt">
</template>

<style scoped>
:where(.ui-avatar) { width: 36px; height: 36px; flex-shrink: 0; object-fit: contain; }
</style>
