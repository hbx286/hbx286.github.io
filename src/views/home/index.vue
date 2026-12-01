<script setup lang="ts">
defineOptions({
  name: 'HomeView',
})
import ProfileCard from '@/components/home/ProfileCard.vue'
import IntroductionCard from '@/components/home/IntroductionCard.vue'
import CareerTimeline from '@/components/home/career/CareerTimeline.vue'
import SkillSection from '@/components/home/SkillSection.vue'
import PageContainer from '@/components/layout/PageContainer.vue'
import { ref, onMounted } from 'vue'

const visible = ref(false)
onMounted(() => {
  requestAnimationFrame(() => {
    visible.value = true
  })
})
</script>

<template>
  <div class="home-page">
    <PageContainer size="wide">
      <div class="grid grid-cols-12 gap-6">
        <div
          class="col-span-12 min-w-0 lg:col-span-8 lg:h-full transition-all duration-700"
          :style="{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
          }"
        >
          <IntroductionCard />
        </div>

        <div
          class="col-span-12 min-w-0 lg:col-span-4 lg:h-full transition-all duration-700 delay-150"
          :style="{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
          }"
        >
          <ProfileCard />
        </div>
      </div>
    </PageContainer>
    <PageContainer size="default" class="career-container">
      <CareerTimeline />
    </PageContainer>
    <PageContainer size="wide" class="skills-container">
      <div
        class="transition-all duration-700 delay-300"
        :style="{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(20px)',
        }"
      >
        <SkillSection />
      </div>
    </PageContainer>
  </div>
</template>

<style scoped>
.home-page {
  padding-block: 48px 72px;
}

.career-container,
.skills-container {
  margin-top: 64px;
}

@media (max-width: 767px) {
  .home-page {
    padding-top: 32px;
  }

  .career-container,
  .skills-container {
    margin-top: 56px;
  }
}
</style>
