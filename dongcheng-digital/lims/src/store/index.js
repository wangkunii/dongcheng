import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { roles } from '@/data/roles'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('token') || '')
  const userInfo = ref(null)
  const role = ref(localStorage.getItem('role') || 'admin')

  const currentRoleConfig = computed(() => roles[role.value] || roles.admin)

  const permissions = computed(() => currentRoleConfig.value.permissions)

  const setToken = (newToken) => {
    token.value = newToken
    localStorage.setItem('token', newToken)
  }

  const setUserInfo = (info) => {
    userInfo.value = info
  }

  const setRole = (newRole) => {
    role.value = newRole
    localStorage.setItem('role', newRole)
  }

  const hasPermission = (permission) => {
    return permissions.value.includes(permission) || permissions.value.includes('all')
  }

  const logout = () => {
    token.value = ''
    userInfo.value = null
    role.value = 'admin'
    localStorage.removeItem('token')
    localStorage.removeItem('role')
  }

  return {
    token,
    userInfo,
    role,
    currentRoleConfig,
    permissions,
    setToken,
    setUserInfo,
    setRole,
    hasPermission,
    logout
  }
})

export const useSystemStore = defineStore('system', () => {
  const sidebarOpened = ref(true)
  const device = ref('desktop')

  const toggleSidebar = () => {
    sidebarOpened.value = !sidebarOpened.value
  }

  const closeSidebar = () => {
    sidebarOpened.value = false
  }

  return {
    sidebarOpened,
    device,
    toggleSidebar,
    closeSidebar
  }
})
