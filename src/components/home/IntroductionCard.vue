<script setup lang="ts">
import { NCard } from 'naive-ui'
import { useRouter } from 'vue-router'
import { computed } from 'vue'

import { profile } from '@/data/profile'
import { getExperience } from '@/utils/date-utils'

const router = useRouter()

const workYear = computed(() => {
  return getExperience(profile.startWorkDate)
})

function navigateTo(path: string) {
  router.push(path)
}
</script>

<template>
  <NCard
    class="glass-card"
    :bordered="false"
    content-style="height: 100%; display: flex; flex-direction: column;"
  >
    <div class="flex flex-col justify-between gap-8 h-full">
      <div class="space-y-6">
        <div>
          <p
            class="text-sm font-medium tracking-wider uppercase"
            style="color: var(--color-text-secondary)"
          >
            关于我
          </p>

          <h1
            class="text-5xl font-bold mt-3 leading-tight"
            style="color: var(--color-text)"
          >
            {{ profile.name }}
          </h1>
        </div>

        <p
          class="text-xl leading-relaxed"
          style="color: var(--color-text-secondary)"
        >
          专注于后端开发、数据平台建设与 AI 应用探索
        </p>

        <div
          class="space-y-1.5 text-sm"
          style="color: var(--color-text-muted)"
        >
          <p>{{ workYear }}开发经验</p>
          <p>Python · FastAPI · PostgreSQL · Doris</p>
          <p>正在学习 Kubernetes · Flink · Agent</p>
        </div>
      </div>
      <div class="flex flex-wrap gap-4">
        <button class="gradient-btn" @click="navigateTo('/project')">
          查看项目
        </button>

        <a class="outline-btn" href="#career">查看经历</a>
      </div>
    </div>
  </NCard>
</template>

<style scoped>
.gradient-btn {
  height: 38px;
  padding: 0 22px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #fff;
  cursor: pointer;
  background: linear-gradient(
    to right,
    var(--color-primary),
    var(--color-secondary)
  );
  transition:
    transform 0.2s var(--ease-out-expo),
    box-shadow 0.3s var(--ease-out-expo);
  outline: none;
}

.gradient-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 0 16px rgba(34, 211, 238, 0.25);
}

.gradient-btn:active {
  transform: translateY(0);
}

.outline-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 38px;
  padding: 0 22px;
  border: 1px solid var(--color-secondary);
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-secondary);
  cursor: pointer;
  background: transparent;
  text-decoration: none;
  transition:
    transform 0.2s var(--ease-out-expo),
    background 0.3s ease,
    box-shadow 0.3s ease;
  outline: none;
}

.outline-btn:hover {
  transform: translateY(-1px);
  background: color-mix(
    in srgb,
    var(--color-secondary) 12%,
    transparent
  );
  box-shadow: 0 0 12px rgba(129, 140, 248, 0.15);
}

.outline-btn:active {
  transform: translateY(0);
}
</style>
