<script setup lang="ts">
import { ref } from 'vue'
import { Icon } from '@iconify/vue'
import { getTechnologyIcon } from '@/data/technology-icons'
import type { CareerProject } from '@/types/career'

const props = defineProps<{
  experienceId: string
  projects: CareerProject[]
}>()

const expandedIds = ref(new Set<string>())

function isExpanded(id: string): boolean {
  return expandedIds.value.has(id)
}

function toggleProject(id: string): void {
  const next = new Set(expandedIds.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  expandedIds.value = next
}

function panelId(id: string): string {
  return `career-project-${props.experienceId}-${id}`
}

function hasDetails(project: CareerProject): boolean {
  return Boolean(
    project.description ||
    project.contributions?.length ||
    project.technologies?.length ||
    project.url,
  )
}
</script>

<template>
  <section class="projects" aria-label="代表项目">
    <h4>代表项目</h4>
    <ul class="project-list">
      <li v-for="project in projects" :key="project.id" class="project">
        <button
          v-if="hasDetails(project)"
          type="button"
          class="project-toggle"
          :aria-expanded="isExpanded(project.id)"
          :aria-controls="panelId(project.id)"
          @click="toggleProject(project.id)"
        >
          <span class="project-copy">
            <span class="project-name">{{ project.name }}</span>
            <span
              v-if="project.description && !isExpanded(project.id)"
              class="project-summary"
              >{{ project.description }}</span
            >
          </span>
          <Icon icon="mdi:chevron-down" aria-hidden="true" />
        </button>
        <div v-else class="project-static">{{ project.name }}</div>
        <div
          v-if="hasDetails(project)"
          :id="panelId(project.id)"
          class="project-panel"
          :class="{ expanded: isExpanded(project.id) }"
          :aria-hidden="!isExpanded(project.id)"
          :inert="!isExpanded(project.id)"
        >
          <div class="project-panel-inner">
            <div class="project-details">
              <div v-if="project.description" class="detail-section">
                <h5>项目简介</h5>
                <p>{{ project.description }}</p>
              </div>
              <div
                v-if="project.contributions?.length"
                class="detail-section"
              >
                <h5>个人贡献</h5>
                <ul class="contributions">
                  <li
                    v-for="contribution in project.contributions"
                    :key="contribution"
                  >
                    <span>{{ contribution }}</span>
                  </li>
                </ul>
              </div>
              <div
                v-if="project.technologies?.length"
                class="detail-section"
              >
                <h5>技术栈</h5>
                <ul class="technologies">
                  <li
                    v-for="technology in project.technologies"
                    :key="technology"
                  >
                    <Icon
                      :icon="getTechnologyIcon(technology)"
                      aria-hidden="true"
                    />
                    <span>{{ technology }}</span>
                  </li>
                </ul>
              </div>
              <a
                v-if="project.url"
                class="project-link"
                :href="project.url"
                target="_blank"
                rel="noopener noreferrer"
              >
                查看项目
                <Icon icon="mdi:arrow-top-right" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.projects {
  margin-top: 20px;
}

.projects h4 {
  margin: 0 0 12px;
  color: var(--color-text-secondary);
  font-size: 14px;
  font-weight: 600;
}

.project-list,
.contributions,
.technologies {
  margin: 0;
  padding: 0;
  list-style: none;
}

.project-list {
  display: grid;
  gap: 10px;
}

.project {
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-card);
}

.project-toggle {
  display: flex;
  width: 100%;
  min-height: 52px;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 16px;
  border: 0;
  background: transparent;
  color: var(--color-text);
  cursor: pointer;
  font: inherit;
  text-align: left;
}

.project-copy {
  display: grid;
  min-width: 0;
  gap: 3px;
}

.project-name {
  color: var(--color-text);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
  overflow-wrap: anywhere;
}

.project-summary {
  display: -webkit-box;
  overflow: hidden;
  color: var(--color-text-secondary);
  font-size: 13px;
  font-weight: 400;
  line-height: 1.5;
  overflow-wrap: anywhere;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.project-static {
  padding: 12px 16px;
  color: var(--color-text);
  font-size: 15px;
  font-weight: 600;
  line-height: 1.6;
}

.project-toggle :deep(svg) {
  flex: none;
  color: var(--color-text-secondary);
  font-size: 18px;
  transition: transform 180ms ease;
}

.project-toggle:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: -3px;
}

.project-toggle[aria-expanded='true'] :deep(svg) {
  transform: rotate(180deg);
}

.project-panel {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition:
    grid-template-rows 180ms ease,
    opacity 180ms ease;
}

.project-panel.expanded {
  grid-template-rows: 1fr;
  opacity: 1;
}

.project-panel-inner {
  min-height: 0;
  overflow: hidden;
}

.project-details {
  padding: 0 16px 16px;
  color: var(--color-text-secondary);
  font-size: 14px;
  line-height: 1.75;
}

.detail-section + .detail-section {
  margin-top: 12px;
}

.detail-section h5 {
  margin: 0 0 5px;
  color: var(--color-text-secondary);
  font-size: 14px;
  font-weight: 600;
}

.detail-section p {
  margin: 0;
}

.contributions {
  display: grid;
  gap: 4px;
}

.contributions li {
  display: grid;
  grid-template-columns: 6px minmax(0, 1fr);
  align-items: start;
  gap: 8px;
}

.contributions li::before {
  width: 5px;
  height: 5px;
  margin-top: 9px;
  border-radius: 50%;
  background: var(--color-primary);
  content: '';
}

.technologies {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.technologies li {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--color-text-secondary);
  font-size: 13px;
}

.technologies li :deep(svg) {
  flex: none;
  color: var(--color-primary);
  font-size: 14px;
}

.project-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 12px;
  color: var(--color-primary);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

@media (prefers-reduced-motion: reduce) {
  .project-panel,
  .project-toggle :deep(svg) {
    transition: none;
  }
}
</style>
