<script setup lang="ts">
import { Icon } from '@iconify/vue'
import type { Note } from '@/types/note'

defineProps<{
  note: Note
}>()
</script>

<template>
  <RouterLink
    :to="{ name: 'note-detail', params: { slug: note.slug } }"
    class="note-row"
  >
    <time class="note-date" :datetime="note.date">
      {{ note.date }}
    </time>

    <div class="note-content">
      <h3 class="note-title">{{ note.title }}</h3>
      <p class="note-summary">{{ note.summary }}</p>

      <div class="note-tags">
        <span v-for="tag in note.tags" :key="tag" class="note-tag">
          #{{ tag }}
        </span>
      </div>
    </div>

    <Icon
      icon="mdi:arrow-up-right"
      class="note-arrow"
      aria-hidden="true"
    />
  </RouterLink>
</template>

<style scoped>
.note-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 8px 20px;
  align-items: start;
  padding: 26px 4px;
  border-bottom: 1px solid var(--color-border);
  text-decoration: none;
}

.note-row:focus-visible {
  border-radius: 6px;
  outline: 2px solid var(--color-primary);
  outline-offset: 4px;
}

.note-date {
  grid-column: 1 / -1;
  color: var(--color-text-muted);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  line-height: 1.5;
}

.note-content {
  min-width: 0;
}

.note-title {
  color: var(--color-text);
  font-size: clamp(18px, 2vw, 22px);
  font-weight: 600;
  line-height: 1.45;
  letter-spacing: -0.02em;
  transition: color 0.2s ease;
}

.note-row:hover .note-title,
.note-row:focus-visible .note-title {
  color: var(--color-primary);
}

.note-arrow {
  margin-top: 2px;
  color: var(--color-text-muted);
  font-size: 20px;
  transition:
    color 0.2s ease,
    transform 0.2s ease;
}

.note-row:hover .note-arrow,
.note-row:focus-visible .note-arrow {
  color: var(--color-primary);
  transform: translate(2px, -2px);
}

.note-summary {
  margin-top: 8px;
  color: var(--color-text-secondary);
  font-size: 14px;
  line-height: 1.6;
}

.note-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  margin-top: 14px;
}

.note-tag {
  color: var(--color-text-muted);
  font-size: 12px;
}

@media (min-width: 640px) {
  .note-row {
    grid-template-columns: 108px minmax(0, 1fr) 20px;
    gap: 20px;
  }

  .note-date {
    grid-column: auto;
    padding-top: 5px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .note-title,
  .note-arrow {
    transition: none;
  }
}
</style>
