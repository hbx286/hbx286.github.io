<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { NButton } from 'naive-ui'
import { Icon } from '@iconify/vue'
import { useRoute, useRouter } from 'vue-router'
import ThemeToggle from './ThemeToggle.vue'
import PageContainer from './PageContainer.vue'
import { profile } from '@/data/profile'

const router = useRouter()
const route = useRoute()
const mobileMenuOpen = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)

watch(
  () => route.fullPath,
  () => {
    mobileMenuOpen.value = false
  },
)

function isActive(path: string) {
  return (
    route.path === path ||
    (path === '/note' && route.path.startsWith('/note/')) ||
    (path === '/home' && route.path === '/')
  )
}

function closeMenuOnEscape() {
  if (!mobileMenuOpen.value) return
  mobileMenuOpen.value = false
  menuButton.value?.focus()
}

const menuList = computed(() => {
  const routes = router.getRoutes()

  return routes
    .filter((route) => typeof route.meta.title === 'string')
    .map((r) => ({
      path: r.path,
      title: r.meta.title,
    }))
})
</script>

<template>
  <header
    class="relative z-20 h-16 border-b backdrop-blur-md"
    :class="$style.header"
    @keydown.esc="closeMenuOnEscape"
  >
    <PageContainer
      size="wide"
      class="h-full flex items-center justify-between gap-3"
    >
      <!-- Left -->
      <div class="flex shrink-0 items-center gap-3">
        <div
          class="w-10 h-10 rounded-lg border flex items-center justify-center"
          :class="$style.logoBorder"
        >
          <Icon
            icon="mdi:cube-outline"
            class="text-2xl"
            :class="$style.logoIcon"
          />
        </div>
        <span
          class="text-xl font-bold tracking-tight"
          :class="$style.logoText"
        >
          hbx
        </span>
      </div>

      <!-- Center -->
      <nav
        class="hidden items-center gap-8 lg:flex"
        aria-label="主导航"
      >
        <RouterLink
          v-for="menu in menuList"
          :key="menu.path"
          :to="menu.path"
          :class="[
            $style.navLink,
            { [$style.active]: isActive(menu.path) },
          ]"
          :aria-current="isActive(menu.path) ? 'page' : undefined"
        >
          {{ menu.title }}
        </RouterLink>
      </nav>

      <!-- Right -->
      <div class="flex shrink-0 items-center gap-1 sm:gap-3">
        <NButton
          tag="a"
          :href="profile.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="在新窗口打开 GitHub 主页"
          style="color: var(--color-text)"
          quaternary
          circle
        >
          <Icon icon="mdi:github" class="text-2xl" />
        </NButton>
        <ThemeToggle />
        <button
          ref="menuButton"
          type="button"
          class="flex h-9 w-9 items-center justify-center rounded-lg lg:hidden"
          :class="$style.menuButton"
          :aria-label="mobileMenuOpen ? '关闭导航菜单' : '打开导航菜单'"
          aria-controls="mobile-navigation"
          :aria-expanded="mobileMenuOpen"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <Icon
            :icon="mobileMenuOpen ? 'mdi:close' : 'mdi:menu'"
            class="text-2xl"
            aria-hidden="true"
          />
        </button>
      </div>
    </PageContainer>
    <nav
      v-show="mobileMenuOpen"
      id="mobile-navigation"
      class="absolute inset-x-0 top-full border-b lg:hidden"
      :class="$style.mobileNav"
      aria-label="移动端主导航"
    >
      <div
        class="mx-auto grid max-w-7xl grid-cols-2 gap-2 px-4 py-4 sm:px-6"
      >
        <RouterLink
          v-for="menu in menuList"
          :key="menu.path"
          :to="menu.path"
          class="rounded-lg px-4 py-3 text-sm"
          :class="[
            $style.mobileNavLink,
            { [$style.mobileActive]: isActive(menu.path) },
          ]"
          :aria-current="isActive(menu.path) ? 'page' : undefined"
          @click="mobileMenuOpen = false"
        >
          {{ menu.title }}
        </RouterLink>
      </div>
    </nav>
  </header>
</template>

<style module scoped>
.header {
  border-bottom-color: var(--color-border) !important;
  background: color-mix(in srgb, var(--color-bg) 80%, transparent);
  backdrop-filter: blur(16px) saturate(1.4);
  -webkit-backdrop-filter: blur(16px) saturate(1.4);
}

.logoBorder {
  border-color: var(--color-primary) !important;
  box-shadow: none;
  transition: box-shadow 0.3s ease;
}

.logoBorder:hover {
  box-shadow:
    0 0 15px rgba(34, 211, 238, 0.5),
    0 0 30px rgba(34, 211, 238, 0.2);
}

.logoIcon {
  color: var(--color-primary) !important;
}

.logoText {
  color: var(--color-text) !important;
}

.navLink {
  position: relative;
  color: var(--color-text-secondary) !important;
  transition: color 0.25s var(--ease-out-expo);
  padding-bottom: 2px;
}

.navLink:hover {
  color: var(--color-text) !important;
}

.navLink::before {
  content: '';
  position: absolute;
  bottom: -21px;
  left: 50%;
  width: 0;
  height: 2px;
  background: var(--color-primary);
  border-radius: 2px;
  transition:
    width 0.3s var(--ease-out-expo),
    left 0.3s var(--ease-out-expo);
}

.navLink:hover::before {
  width: 100%;
  left: 0;
}

.navLink.active {
  color: var(--color-primary) !important;
}

.navLink.active::after {
  content: '';
  position: absolute;
  bottom: -21px;
  left: 50%;
  width: 0;
  height: 2px;
  background: var(--color-primary);
  box-shadow:
    0 0 10px var(--color-primary),
    0 0 20px var(--color-primary);
  border-radius: 2px;
  transition:
    width 0.3s var(--ease-out-expo),
    left 0.3s var(--ease-out-expo);
}

.navLink.active::after {
  width: 100%;
  left: 0;
}

.menuButton {
  color: var(--color-text);
}

.menuButton:hover {
  background: var(--color-card);
}

.mobileNav {
  border-color: var(--color-border);
  background: var(--color-bg);
  box-shadow: 0 16px 24px -18px var(--glow-primary);
}

.mobileNavLink {
  color: var(--color-text-secondary);
}

.mobileNavLink:hover,
.mobileActive {
  color: var(--color-primary);
  background: var(--color-card);
}
</style>
