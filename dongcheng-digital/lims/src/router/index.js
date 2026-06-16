import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/components/Layout.vue'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/Dashboard.vue'),
        meta: { title: '仪表盘' }
      },
      {
        path: 'profile',
        name: 'Profile',
        component: () => import('@/views/Profile.vue'),
        meta: { title: '个人中心' }
      },
      {
        path: 'settings',
        name: 'Settings',
        component: () => import('@/views/Settings.vue'),
        meta: { title: '系统设置' }
      },
      {
        path: 'business/contract',
        name: 'Contract',
        component: () => import('@/views/Business/Contract.vue'),
        meta: { title: '合同评审' }
      },
      {
        path: 'business/sample',
        name: 'Sample',
        component: () => import('@/views/Business/Sample.vue'),
        meta: { title: '样品登记' }
      },
      {
        path: 'business/task',
        name: 'Task',
        component: () => import('@/views/Business/Task.vue'),
        meta: { title: '任务分配' }
      },
      {
        path: 'business/test',
        name: 'Test',
        component: () => import('@/views/Business/Test.vue'),
        meta: { title: '做样/原始记录' }
      },
      {
        path: 'business/audit',
        name: 'Audit',
        component: () => import('@/views/Business/Audit.vue'),
        meta: { title: '结果审核' }
      },
      {
        path: 'business/report',
        name: 'Report',
        component: () => import('@/views/Business/Report.vue'),
        meta: { title: '报告编制' }
      },
      {
        path: 'resource/device',
        name: 'Device',
        component: () => import('@/views/Resource/Device.vue'),
        meta: { title: '设备管理' }
      },
      {
        path: 'resource/person',
        name: 'Person',
        component: () => import('@/views/Resource/Person.vue'),
        meta: { title: '人员管理' }
      },
      {
        path: 'resource/material',
        name: 'Material',
        component: () => import('@/views/Resource/Material.vue'),
        meta: { title: '材料管理' }
      },
      {
        path: 'quality/inner-audit',
        name: 'InnerAudit',
        component: () => import('@/views/Quality/InnerAudit.vue'),
        meta: { title: '内审' }
      },
      {
        path: 'quality/correct',
        name: 'Correct',
        component: () => import('@/views/Quality/Correct.vue'),
        meta: { title: '纠正预防' }
      },
      {
        path: 'office/notice',
        name: 'Notice',
        component: () => import('@/views/Office/Notice.vue'),
        meta: { title: '公告' }
      },
      {
        path: 'office/mail',
        name: 'Mail',
        component: () => import('@/views/Office/Mail.vue'),
        meta: { title: '邮件' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
