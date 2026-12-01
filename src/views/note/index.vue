<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import NoteFilter from '@/components/note/NoteFilter.vue'
import NoteGroup from '@/components/note/NoteGroup.vue'
import PageContainer from '@/components/layout/PageContainer.vue'

import { notes } from '@/data/notes'
import { categories } from '@/data/note-categories'

defineOptions({
  name: 'NoteView',
})

const route = useRoute()
const router = useRouter()

const allTags = computed(() => {
  const tagSet = new Set<string>()
  for (const note of notes) {
    for (const tag of note.tags) {
      tagSet.add(tag)
    }
  }
  return Array.from(tagSet).sort()
})

const activeTag = computed(() => {
  const tag = route.query.tag
  return typeof tag === 'string' && allTags.value.includes(tag)
    ? tag
    : '全部'
})

const filteredNotes = computed(() => {
  if (activeTag.value === '全部') return notes
  return notes.filter((note) => note.tags.includes(activeTag.value))
})

const groupedNotes = computed(() => {
  const groups: { category: string; notes: typeof notes }[] = []
  for (const cat of categories) {
    const matched = filteredNotes.value.filter(
      (note) => note.category === cat.key,
    )
    if (matched.length > 0) {
      groups.push({ category: cat.label, notes: matched })
    }
  }
  return groups
})

const noteCounts = computed(() => {
  const counts: Record<string, number> = { 全部: notes.length }
  for (const tag of allTags.value) {
    counts[tag] = notes.filter((n) => n.tags.includes(tag)).length
  }
  return counts
})

function onTagSelect(tag: string) {
  router.push({
    name: 'note',
    query: tag === '全部' ? {} : { tag },
  })
}
</script>

<template>
  <PageContainer size="default" class="note-page py-12 md:py-16">
    <header class="note-intro">
      <h1>笔记</h1>
      <p class="note-description">记录学到的知识与工具的使用方法。</p>
    </header>

    <template v-if="notes.length > 0">
      <div class="mb-10">
        <NoteFilter
          :tags="allTags"
          :active-tag="activeTag"
          :note-counts="noteCounts"
          @select="onTagSelect"
        />
      </div>

      <div class="space-y-12">
        <NoteGroup
          v-for="group in groupedNotes"
          :key="group.category"
          :category="group.category"
          :notes="group.notes"
        />
      </div>
    </template>

    <div v-else class="text-center py-24">
      <div style="color: var(--color-text-muted)">
        <div
          class="inline-flex h-20 w-20 items-center justify-center rounded-full mb-5 border"
          :style="{
            borderColor: 'var(--color-border)',
            color: 'var(--color-text-muted)',
          }"
        >
          <svg
            class="w-8 h-8"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path
              d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
            />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
          </svg>
        </div>
        <p class="text-lg font-medium" style="color: var(--color-text)">
          暂无笔记
        </p>
        <p
          class="text-sm mt-1.5"
          style="color: var(--color-text-muted)"
        >
          暂时没有公开笔记
        </p>
      </div>
    </div>
  </PageContainer>
</template>

<style scoped>
.note-intro {
  max-width: 680px;
  margin-bottom: 32px;
}

.note-intro h1 {
  color: var(--color-text);
  font-size: clamp(30px, 4vw, 44px);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

.note-description {
  margin-top: 16px;
  color: var(--color-text-secondary);
  font-size: 15px;
  line-height: 1.7;
}
</style>
