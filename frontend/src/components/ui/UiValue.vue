<template>
  <span class="ui-value"><slot /></span>
</template>

<style scoped>
:where(.ui-value) {
  min-width: 32px;
  min-height: 32px;
  display: grid;
  place-items: center;
  border: 1px solid #a48558;
  border-radius: 4px;
  background: linear-gradient(135deg,#3c291b,#1d140e);
  color: #f0d5a9;
  font: 700 1rem/1 var(--serif);
}
</style>
