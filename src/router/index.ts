import type { RouteRecordRaw } from 'vue-router'
import { createRouter, createWebHashHistory } from 'vue-router'
import { notes } from '@/data/notes'

const defaultDescription =
  'hbx 的个人站点，记录后端开发、数据平台和 AI 应用相关的学习与实践。'

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('@/layouts/DefaultLayout.vue'),
    children: [
      {
        path: '',
        redirect: '/home',
      },
      {
        path: 'home',
        name: 'home',
        component: () => import('@/views/home/index.vue'),
        meta: {
          title: '首页',
          description: defaultDescription,
          // icon: 'mdi:home',
        },
      },
      {
        path: 'project',
        name: 'project',
        component: () => import('@/views/project/index.vue'),
        meta: {
          title: '项目',
          description: 'hbx 的项目页面，目前暂无公开内容。',
          // icon: 'mdi:project',
        },
      },
      {
        path: 'lab',
        name: 'lab',
        component: () => import('@/views/laboratory/index.vue'),
        meta: {
          title: '实验室',
          description: 'hbx 的实验室页面，目前暂无公开内容。',
          // icon: 'mdi:lab',
        },
      },
      {
        path: 'note',
        name: 'note',
        component: () => import('@/views/note/index.vue'),
        meta: {
          title: '笔记',
          description: 'hbx 的笔记页面，目前暂无公开内容。',
          // icon: 'mdi:note',
        },
      },
      {
        path: 'note/:slug',
        name: 'note-detail',
        component: () => import('@/views/note/detail.vue'),
      },
      {
        path: 'about',
        name: 'about',
        component: () => import('@/views/about/index.vue'),
        meta: {
          title: '关于我',
          description: 'hbx 的关于我页面，目前暂无公开内容。',
          // icon: 'mdi:about',
        },
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(_to, _from, savedPosition) {
    return savedPosition ?? { top: 0 }
  },
})

router.afterEach((to) => {
  const slug = typeof to.params.slug === 'string' ? to.params.slug : ''
  const note =
    to.name === 'note-detail'
      ? notes.find((item) => item.slug === slug)
      : undefined
  const title =
    note?.title ??
    (to.name === 'note-detail'
      ? '文章不存在'
      : typeof to.meta.title === 'string'
        ? to.meta.title
        : '首页')
  document.title =
    title === '首页' ? 'hbx · 后端、数据与 AI' : `${title} | hbx`

  const description =
    note?.summary ??
    (typeof to.meta.description === 'string'
      ? to.meta.description
      : defaultDescription)
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', description)
})

export default router
