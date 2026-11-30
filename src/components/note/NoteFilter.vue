<script setup lang="ts">
defineProps<{
  tags: string[]
  activeTag: string
  noteCounts: Record<string, number>
}>()

const emit = defineEmits<{
  select: [tag: string]
}>()
</script>

<template>
  <div
    class="flex flex-wrap gap-2"
    role="group"
    aria-label="按标签筛选笔记"
  >
    <button
      type="button"
      class="tag-btn"
      :class="{ active: activeTag === '全部' }"
      :aria-pressed="activeTag === '全部'"
      @click="emit('select', '全部')"
    >
      全部
      <span class="tag-count">{{ noteCounts['全部'] }}</span>
    </button>

    <button
      v-for="tag in tags"
      :key="tag"
      type="button"
      class="tag-btn"
      :class="{ active: activeTag === tag }"
      :aria-pressed="activeTag === tag"
      @click="emit('select', tag)"
    >
      {{ tag }}
      <span class="tag-count">{{ noteCounts[tag] || 0 }}</span>
    </button>
  </div>
</template>

<style scoped>
.tag-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  border: 1px solid transparent;
  border-radius: 7px;
  background: transparent;
  color: var(--color-text-secondary);
  font-size: 13px;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.tag-btn:hover {
  background: color-mix(in srgb, var(--color-primary) 7%, transparent);
  color: var(--color-text);
}

.tag-btn:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.tag-btn.active {
  background: color-mix(in srgb, var(--color-primary) 13%, transparent);
  color: var(--color-primary);
  font-weight: 600;
}

.tag-count {
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  opacity: 0.65;
}
</style>
