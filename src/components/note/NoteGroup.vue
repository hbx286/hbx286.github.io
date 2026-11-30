<script setup lang="ts">
import type { Note } from '@/types/note'
import NoteCard from './NoteCard.vue'

defineProps<{
  category: string
  notes: Note[]
}>()
</script>

<template>
  <section class="note-group">
    <div class="group-heading">
      <h2 class="group-title">{{ category }}</h2>
      <span class="group-count">{{ notes.length }} 篇笔记</span>
    </div>

    <div>
      <NoteCard v-for="note in notes" :key="note.slug" :note="note" />
    </div>
  </section>
</template>

<style scoped>
.group-heading {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--color-border);
}

.group-title {
  color: var(--color-text);
  font-size: 15px;
  font-weight: 600;
}

.group-count {
  color: var(--color-text-muted);
  font-size: 12px;
  white-space: nowrap;
}
</style>
