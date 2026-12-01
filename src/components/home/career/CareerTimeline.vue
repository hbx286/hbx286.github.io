<script setup lang="ts">
import { computed } from 'vue'
import TimelineList from '@/components/timeline/TimelineList.vue'
import TimelineItem from '@/components/timeline/TimelineItem.vue'
import CareerExperience from './CareerExperience.vue'
import { careerExperiences } from '@/data/career'
import {
  formatCareerDuration,
  formatCareerPeriod,
} from '@/utils/career-date'

const experiences = computed(() =>
  [...careerExperiences].sort((a, b) =>
    b.startDate.localeCompare(a.startDate),
  ),
)
</script>

<template>
  <section id="career" class="career" aria-labelledby="career-title">
    <!-- <header class="career-heading">
      <h2 id="career-title">经历时间线</h2>
    </header> -->
    <TimelineList aria-label="经历时间线">
      <TimelineItem
        v-for="experience in experiences"
        :key="experience.id"
        :current="!experience.endDate"
      >
        <CareerExperience
          :experience="experience"
          :period="
            formatCareerPeriod(experience.startDate, experience.endDate)
          "
          :duration="
            experience.showDuration === false
              ? undefined
              : formatCareerDuration(
                  experience.startDate,
                  experience.endDate,
                )
          "
        />
      </TimelineItem>
    </TimelineList>
  </section>
</template>

<style scoped>
.career {
  scroll-margin-top: 30px;
}

.career-heading {
  margin-bottom: 20px;
}

.career-heading h2 {
  margin: 0;
  color: var(--color-text);
  font-size: clamp(32px, 4vw, 36px);
  font-weight: 700;
  letter-spacing: -0.04em;
}

.career-heading p {
  margin: 10px 0 0;
  color: var(--color-text-secondary);
  font-size: 14px;
  line-height: 1.7;
}

@media (max-width: 700px) {
  .career-heading {
    margin-bottom: 34px;
  }
}
</style>
