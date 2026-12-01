<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: 'wide' | 'default' | 'reading' | 'full'
  }>(),
  { size: 'wide' },
)
</script>

<template>
  <div class="page-container" :class="`page-container--${size}`">
    <slot />
  </div>
</template>

<style scoped>
.page-container {
  width: 100%;
  margin-inline: auto;
  padding-inline: 16px;
}

.page-container--wide {
  max-width: 1248px;
}

.page-container--default {
  max-width: 1008px;
}

.page-container--reading {
  max-width: 848px;
}

.page-container--full {
  max-width: none;
}

@media (min-width: 640px) {
  .page-container {
    padding-inline: 24px;
  }
}
</style>
