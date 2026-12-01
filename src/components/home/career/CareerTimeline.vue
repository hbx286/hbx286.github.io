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
    <TimelineList aria-label="经历时间线">
      <TimelineItem
        v-for="experience in experiences"
        :key="experience.id"
        :current="!experience.endDate"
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
  scroll-margin-top: 88px;
}
</style>
