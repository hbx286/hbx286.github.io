<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

import { notes } from '@/data/notes'
import { renderNote, type RenderedNote } from '@/utils/render-note'
import PageContainer from '@/components/layout/PageContainer.vue'

defineOptions({ name: 'NoteDetailView' })

const route = useRoute()
const slug = computed(() => String(route.params.slug ?? ''))
const note = computed(() =>
  notes.find((item) => item.slug === slug.value),
)

const noteFiles = import.meta.glob<string>('../../content/notes/*.md', {
  query: '?raw',
  import: 'default',
})
const rendered = ref<RenderedNote | null>(null)
const loading = ref(false)

watch(
  slug,
  async (currentSlug, _previousSlug, onCleanup) => {
    let cancelled = false
    onCleanup(() => {
      cancelled = true
    })

    rendered.value = null
    const load = noteFiles[`../../content/notes/${currentSlug}.md`]
    if (!note.value || !load) {
      loading.value = false
      return
    }

    loading.value = true
    try {
      const source = await load()
      if (!cancelled) rendered.value = renderNote(source)
    } catch {
      if (!cancelled) rendered.value = null
    } finally {
      if (!cancelled) loading.value = false
    }
  },
  { immediate: true },
)

function scrollToHeading(id: string) {
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches
  document.getElementById(id)?.scrollIntoView({
    behavior: reducedMotion ? 'auto' : 'smooth',
    block: 'start',
  })
}

async function copyShellCode(event: MouseEvent) {
  const target = event.target
  if (!(target instanceof Element)) return

  const button = target.closest<HTMLButtonElement>('.copy-code-button')
  const article = event.currentTarget
  if (
    !button ||
    !(article instanceof HTMLElement) ||
    !article.contains(button)
  ) {
    return
  }

  const code = button.parentElement?.querySelector('pre code')
  if (!code) return

  try {
    await navigator.clipboard.writeText(code.textContent ?? '')
    button.dataset.copyState = 'success'
    button.setAttribute('aria-label', '复制成功')
    button.title = '复制成功'
  } catch {
    button.dataset.copyState = 'error'
    button.setAttribute('aria-label', '复制失败，请重试')
    button.title = '复制失败，请重试'
  }

  window.setTimeout(() => {
    delete button.dataset.copyState
    button.setAttribute('aria-label', '复制命令')
    button.title = '复制命令'
  }, 2000)
}
</script>

<template>
  <PageContainer size="default" class="note-detail py-12 md:py-16">
    <nav class="breadcrumb" aria-label="面包屑导航">
      <RouterLink :to="{ name: 'note' }">笔记</RouterLink>
      <template v-if="note">
        <span class="breadcrumb-separator" aria-hidden="true">/</span>
        <span class="breadcrumb-current" aria-current="page">
          {{ note.title }}
        </span>
      </template>
    </nav>

    <div v-if="!note" class="py-24 text-center">
      <h1 class="text-2xl font-semibold">文章不存在</h1>
      <p class="mt-3" style="color: var(--color-text-secondary)">
        请从笔记列表重新选择。
      </p>
    </div>

    <template v-else>
      <header class="article-header mt-9 mb-12">
        <h1 class="article-title">
          {{ note.title }}
        </h1>
        <p class="article-summary">
          {{ note.summary }}
        </p>
        <p class="article-date">
          整理于 <time :datetime="note.date">{{ note.date }}</time>
        </p>
      </header>

      <p
        v-if="loading"
        class="py-12"
        style="color: var(--color-text-muted)"
      >
        正在加载文章…
      </p>

      <div
        v-else-if="rendered"
        class="grid gap-10 lg:grid-cols-[minmax(0,1fr)_208px] lg:gap-12"
      >
        <aside
          v-if="rendered.headings.length"
          class="toc lg:order-2 lg:sticky lg:top-8 lg:self-start"
          aria-label="文章目录"
        >
          <h2 class="toc-title">本页目录</h2>
          <nav class="toc-links">
            <button
              v-for="heading in rendered.headings"
              :key="heading.id"
              type="button"
              class="toc-link"
              :class="{ 'toc-subheading': heading.level === 3 }"
              @click="scrollToHeading(heading.id)"
            >
              {{ heading.title }}
            </button>
          </nav>
        </aside>

        <div class="min-w-0 lg:order-1">
          <article
            class="article-prose"
            @click="copyShellCode"
            v-html="rendered.html"
          />
        </div>
      </div>

      <p v-else class="py-12" style="color: var(--color-text-muted)">
        文章暂时无法加载。
      </p>
    </template>
  </PageContainer>
</template>

<style scoped>
.breadcrumb {
  display: flex;
  align-items: baseline;
  gap: 10px;
  min-width: 0;
  color: var(--color-text-muted);
  font-size: 13px;
  line-height: 1.5;
}

.breadcrumb a {
  flex: none;
  color: var(--color-text-secondary);
  text-decoration: none;
}

.breadcrumb a:hover {
  color: var(--color-primary);
}

.breadcrumb a:focus-visible,
.toc-link:focus-visible {
  border-radius: 3px;
  outline: 2px solid var(--color-primary);
  outline-offset: 3px;
}

.breadcrumb-current {
  overflow: hidden;
  color: var(--color-text-secondary);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.article-header {
  max-width: 700px;
}

.article-title {
  color: var(--color-text);
  font-size: clamp(32px, 4vw, 46px);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

.article-summary {
  margin-top: 18px;
  color: var(--color-text-secondary);
  font-size: 16px;
  line-height: 1.7;
}

.article-date {
  margin-top: 20px;
  color: var(--color-text-muted);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.toc {
  padding-left: 18px;
  border-left: 1px solid var(--color-border);
}

.toc-title {
  margin-bottom: 13px;
  color: var(--color-text);
  font-size: 13px;
  font-weight: 600;
}

.toc-links {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
}

.toc-link {
  padding: 4px 0;
  color: var(--color-text-secondary);
  font-size: 13px;
  line-height: 1.5;
  text-align: left;
  cursor: pointer;
}

.toc-subheading {
  padding-left: 12px;
}

.toc-link:hover,
.toc-link:focus-visible {
  color: var(--color-primary);
}

.article-prose {
  max-width: 45rem;
  min-width: 0;
  color: var(--color-text);
  font-size: 16px;
  line-height: 1.85;
}

.article-prose :deep(h2),
.article-prose :deep(h3) {
  color: var(--color-text);
  font-weight: 700;
  line-height: 1.4;
  scroll-margin-top: 24px;
}

.article-prose :deep(h2) {
  margin: 2.4em 0 0.8em;
  padding-top: 1.2em;
  border-top: 1px solid var(--color-border);
  font-size: 1.45rem;
}

.article-prose :deep(h2:first-child) {
  margin-top: 0;
  padding-top: 0;
  border-top: 0;
}

.article-prose :deep(h3) {
  margin: 1.8em 0 0.6em;
  font-size: 1.15rem;
}

.article-prose :deep(p),
.article-prose :deep(ul),
.article-prose :deep(ol),
.article-prose :deep(pre),
.article-prose :deep(table) {
  margin: 0 0 1.2em;
}

.article-prose :deep(ul),
.article-prose :deep(ol) {
  padding-left: 1.5em;
}

.article-prose :deep(ul) {
  list-style: disc;
}

.article-prose :deep(ol) {
  list-style: decimal;
}

.article-prose :deep(a) {
  color: var(--color-primary);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.article-prose :deep(pre) {
  overflow-x: auto;
  padding: 16px 18px;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-card);
  line-height: 1.6;
}

.article-prose :deep(.shell-code-block) {
  position: relative;
}

.article-prose :deep(.shell-code-block pre) {
  padding-right: 54px;
}

.article-prose :deep(.copy-code-button) {
  position: absolute;
  top: 9px;
  right: 9px;
  display: grid;
  width: 30px;
  height: 30px;
  place-items: center;
  border: 0;
  border-radius: 6px;
  background: var(--color-card);
  color: var(--color-text-secondary);
  cursor: pointer;
}

.article-prose :deep(.copy-code-button:hover),
.article-prose :deep(.copy-code-button:focus-visible) {
  color: var(--color-primary);
}

.article-prose :deep(.copy-code-button:focus-visible) {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.article-prose :deep(.copy-code-button svg) {
  width: 17px;
  height: 17px;
}

.article-prose :deep(.success-icon),
.article-prose
  :deep(.copy-code-button[data-copy-state='success'] .copy-icon) {
  display: none;
}

.article-prose
  :deep(.copy-code-button[data-copy-state='success'] .success-icon) {
  display: block;
}

.article-prose :deep(.copy-code-button[data-copy-state='success']) {
  color: var(--color-primary);
}

.article-prose :deep(code) {
  padding: 0.15em 0.35em;
  border-radius: 4px;
  background: var(--color-card);
  color: var(--color-text);
  font-size: 0.9em;
}

.article-prose :deep(pre code) {
  padding: 0;
  background: transparent;
}

.article-prose :deep(table) {
  display: block;
  overflow-x: auto;
  width: 100%;
  border-collapse: collapse;
}

.article-prose :deep(th),
.article-prose :deep(td) {
  padding: 9px 12px;
  border: 1px solid var(--color-border);
  text-align: left;
  white-space: nowrap;
}

.article-prose :deep(th) {
  color: var(--color-text);
}
</style>
