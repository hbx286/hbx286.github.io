<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import ExperienceProjects from './ExperienceProjects.vue'
import { getTechnologyIcon } from '@/data/technology-icons'
import type { CareerEntryType, CareerExperience } from '@/types/career'

const props = defineProps<{
  experience: CareerExperience
  period: string
  duration?: string
}>()
const logoFailed = ref(false)

const entryIcons: Record<CareerEntryType, string> = {
  work: 'mdi:domain',
  education: 'mdi:school-outline',
  project: 'mdi:folder-outline',
  milestone: 'mdi:flag-outline',
}

const entryIcon = computed(() => entryIcons[props.experience.type])

watch(
  () => props.experience.logo,
  () => {
    logoFailed.value = false
  },
)
</script>

<template>
  <article class="experience">
    <div class="experience-heading">
      <div class="experience-time">
        <span class="period">{{ period }}</span>
        <span v-if="duration" class="duration">{{ duration }}</span>
      </div>
      <div class="logo" aria-hidden="true">
        <img
          v-if="experience.logo && !logoFailed"
          :src="experience.logo"
          alt=""
          @error="logoFailed = true"
        />
        <Icon v-else :icon="entryIcon" />
      </div>
      <div class="heading-copy">
        <div class="title-row">
          <h3>
            <a
              v-if="experience.url"
              :href="experience.url"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ experience.title }}
              <Icon icon="mdi:arrow-top-right" aria-hidden="true" />
            </a>
            <span v-else>{{ experience.title }}</span>
          </h3>
          <span v-if="experience.subtitle" class="subtitle">{{
            experience.subtitle
          }}</span>
          <span v-if="!experience.endDate" class="current-label"
            >当前</span
          >
        </div>
        <p v-if="experience.location" class="meta">
          <Icon icon="mdi:map-marker-outline" aria-hidden="true" />
          <span>{{ experience.location }}</span>
        </p>
      </div>
    </div>

    <div
      v-if="experience.technologies?.length"
      class="technology-group"
    >
      <h4>技术栈</h4>
      <ul class="technologies">
        <li
          v-for="technology in experience.technologies"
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

    <section v-if="experience.description" class="description-section">
      <h4>经历概述</h4>
      <p class="description">{{ experience.description }}</p>
    </section>

    <section
      v-if="experience.achievements?.length"
      class="achievement-section"
      aria-label="工作成果"
    >
      <h4>工作成果</h4>
      <ul class="achievements">
        <li
          v-for="achievement in experience.achievements"
          :key="achievement"
        >
          <span>{{ achievement }}</span>
        </li>
      </ul>
    </section>

    <ExperienceProjects
      v-if="experience.projects?.length"
      :experience-id="experience.id"
      :projects="experience.projects"
    />
  </article>
</template>

<style scoped>
.experience {
  width: 100%;
  min-width: 0;
}

.experience-heading {
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr);
  align-items: start;
  gap: 14px;
}

.experience-time {
  display: none;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  padding-top: 2px;
  text-align: right;
}

.period {
  color: var(--color-text);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.duration {
  color: var(--color-text-secondary);
  font-size: 13px;
  line-height: 1.5;
}

.logo {
  display: flex;
  width: 56px;
  min-height: 56px;
  flex: none;
  align-self: stretch;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-card);
  color: var(--color-text-secondary);
}

.logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.logo :deep(svg) {
  font-size: 30px;
}

.heading-copy {
  min-width: 0;
  padding-top: 1px;
}

.title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px 12px;
}

.title-row h3 {
  margin: 0;
  color: var(--color-text);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.4;
  overflow-wrap: anywhere;
}

.title-row a {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  color: inherit;
  text-decoration: none;
}

.title-row a:hover {
  color: var(--color-primary);
}

.title-row a :deep(svg) {
  font-size: 16px;
}

.current-label {
  padding: 2px 7px;
  border: 1px solid var(--color-border-hover);
  border-radius: 4px;
  color: var(--color-primary);
  font-size: 12px;
  font-weight: 600;
}

.subtitle {
  color: var(--color-text-secondary);
  font-size: 15px;
  font-weight: 500;
  line-height: 1.5;
}

.meta {
  display: flex;
  align-items: center;
  gap: 4px;
  margin: 4px 0 0;
  color: var(--color-text-secondary);
  font-size: 15px;
  font-weight: 500;
  line-height: 1.5;
}

.meta :deep(svg) {
  flex: none;
  font-size: 16px;
}

.description,
.achievements {
  color: var(--color-text-secondary);
  font-size: 15px;
  line-height: 1.75;
}

.description-section {
  margin-top: 18px;
}

.description {
  margin: 0;
}

.achievement-section {
  margin-top: 18px;
}

.description-section h4,
.achievement-section h4,
.technology-group h4 {
  margin: 0 0 8px;
  color: var(--color-text-secondary);
  font-size: 14px;
  font-weight: 600;
}

.technology-group {
  margin-top: 12px;
}

.achievements {
  display: grid;
  gap: 5px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.achievements li {
  display: grid;
  grid-template-columns: 6px minmax(0, 1fr);
  align-items: start;
  gap: 10px;
}

.achievements li::before {
  width: 6px;
  height: 6px;
  margin-top: 10px;
  border-radius: 50%;
  background: var(--color-primary);
  content: '';
}

.technologies {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.technologies li {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 7px;
  border: 1px solid var(--color-border);
  border-radius: 5px;
  color: var(--color-text-secondary);
  font-size: 13px;
  line-height: 1.4;
}

.technologies li :deep(svg) {
  flex: none;
  color: var(--color-primary);
  font-size: 15px;
}

@media (min-width: 768px) and (max-width: 1023px) {
  .experience-heading {
    grid-template-columns: 56px minmax(0, 1fr) max-content;
  }

  .experience-time {
    display: flex;
    grid-column: 3;
    grid-row: 1;
  }

  .logo {
    grid-column: 1;
    grid-row: 1;
  }

  .heading-copy {
    grid-column: 2;
    grid-row: 1;
  }
}

@media (max-width: 767px) {
  .experience-heading {
    grid-template-columns: 44px minmax(0, 1fr);
    gap: 8px 12px;
  }

  .experience-time {
    display: flex;
    grid-column: 2;
    grid-row: 1;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 4px 10px;
    padding-top: 0;
    text-align: left;
  }

  .period {
    white-space: normal;
  }

  .logo {
    grid-column: 1;
    grid-row: 2;
    width: 44px;
    min-height: 44px;
  }

  .logo :deep(svg) {
    font-size: 24px;
  }

  .heading-copy {
    grid-column: 2;
    grid-row: 2;
  }

  .title-row h3 {
    font-size: 18px;
  }
}
</style>
