<script setup lang="ts">
withDefaults(
  defineProps<{
    current?: boolean
    period: string
    duration?: string
  }>(),
  { current: false },
)
</script>

<template>
  <li class="timeline-item" :class="{ current }">
    <div class="timeline-date">
      <span class="period">{{ period }}</span>
      <span v-if="duration" class="duration">{{ duration }}</span>
    </div>
    <div class="timeline-axis" aria-hidden="true">
      <span class="timeline-marker"></span>
    </div>
    <div class="timeline-body"><slot /></div>
  </li>
</template>

<style scoped>
.timeline-item {
  display: grid;
  grid-template-columns: 160px 18px minmax(0, 1fr);
  column-gap: 16px;
  padding-bottom: 40px;
}

.timeline-item:last-child {
  padding-bottom: 0;
}

.timeline-date {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
  padding-top: 1px;
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.period {
  color: var(--color-text);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
  white-space: nowrap;
}

.current .period {
  color: var(--color-primary);
}

.duration {
  color: var(--color-text-muted);
  font-size: 12px;
  line-height: 1.5;
}

.timeline-axis {
  position: relative;
  min-height: 100%;
}

.timeline-axis::after {
  position: absolute;
  top: 12px;
  bottom: -40px;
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
  top: 5px;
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

@media (max-width: 1023px) {
  .timeline-item {
    grid-template-columns: 18px minmax(0, 1fr);
    column-gap: 16px;
  }

  .timeline-date {
    display: none;
  }
}

@media (max-width: 767px) {
  .timeline-item {
    grid-template-columns: 16px minmax(0, 1fr);
    column-gap: 10px;
    padding-bottom: 36px;
  }

  .timeline-axis::after {
    bottom: -36px;
  }
}
</style>
