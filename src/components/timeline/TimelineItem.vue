<script setup lang="ts">
withDefaults(
  defineProps<{
    current?: boolean
  }>(),
  { current: false },
)
</script>

<template>
  <li class="timeline-item" :class="{ current }">
    <div class="timeline-axis" aria-hidden="true">
      <span class="timeline-marker"></span>
    </div>
    <div class="timeline-body"><slot /></div>
  </li>
</template>

<style scoped>
.timeline-item {
  display: grid;
  grid-template-columns: 26px minmax(0, 1fr);
  column-gap: 24px;
  padding-bottom: 46px;
}

.timeline-item:last-child {
  padding-bottom: 0;
}

.timeline-axis {
  position: relative;
  min-height: 100%;
}

.timeline-axis::after {
  position: absolute;
  top: 12px;
  bottom: -46px;
  left: 50%;
  width: 1px;
  background: var(--color-border-hover);
  content: '';
}

.timeline-item:last-child .timeline-axis::after {
  display: none;
}

.timeline-marker {
  position: absolute;
  z-index: 1;
  top: 4px;
  left: 50%;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--color-text-muted);
  transform: translateX(-50%);
}

.current .timeline-marker {
  background: var(--color-primary);
  box-shadow: 0 0 0 3px
    color-mix(in srgb, var(--color-primary) 22%, transparent);
}

.timeline-body {
  min-width: 0;
}

@media (max-width: 700px) {
  .timeline-item {
    grid-template-columns: 18px minmax(0, 1fr);
    column-gap: 16px;
    padding-bottom: 40px;
  }

  .timeline-axis::after {
    bottom: -40px;
  }
}
</style>
