<template>
  <el-container class="layout-container">
    <transition name="sidebar">
      <el-aside 
        v-show="!isMobile || sidebarOpened" 
        :width="sidebarWidth" 
        class="sidebar"
        :class="{ 'sidebar-mobile': isMobile }"
      >
        <div class="logo">
          <h3 v-if="sidebarOpened || !isMobile">东成LIMS</h3>
          <h3 v-else class="logo-icon">DC</h3>
        </div>
        <el-menu
          :default-active="activeMenu"
          router
          class="sidebar-menu"
          :collapse="!sidebarOpened && !isMobile"
        >
          <el-sub-menu v-if="hasSidebar('dashboard')" index="1">
            <template #title>
              <el-icon><DataAnalysis /></el-icon>
              <span v-show="sidebarOpened || !isMobile">仪表盘</span>
            </template>
            <el-menu-item index="/dashboard">首页概览</el-menu-item>
          </el-sub-menu>
          <el-sub-menu v-if="hasSidebar('business')" index="2">
            <template #title>
              <el-icon><Document /></el-icon>
              <span v-show="sidebarOpened || !isMobile">业务流程</span>
            </template>
            <el-menu-item index="/business/contract">合同评审</el-menu-item>
            <el-menu-item index="/business/sample">样品登记</el-menu-item>
            <el-menu-item index="/business/task">任务分配</el-menu-item>
            <el-menu-item index="/business/test">做样/原始记录</el-menu-item>
            <el-menu-item index="/business/audit">结果审核</el-menu-item>
            <el-menu-item index="/business/report">报告编制</el-menu-item>
          </el-sub-menu>
          <el-sub-menu v-if="hasSidebar('resource')" index="3">
            <template #title>
              <el-icon><Box /></el-icon>
              <span v-show="sidebarOpened || !isMobile">资源管理</span>
            </template>
            <el-menu-item index="/resource/device">设备管理</el-menu-item>
            <el-menu-item index="/resource/person">人员管理</el-menu-item>
            <el-menu-item index="/resource/material">材料管理</el-menu-item>
          </el-sub-menu>
          <el-sub-menu v-if="hasSidebar('quality')" index="4">
            <template #title>
              <el-icon><Coin /></el-icon>
              <span v-show="sidebarOpened || !isMobile">质量管理</span>
            </template>
            <el-menu-item index="/quality/inner-audit">内审</el-menu-item>
            <el-menu-item index="/quality/correct">纠正预防</el-menu-item>
          </el-sub-menu>
          <el-sub-menu v-if="hasSidebar('office')" index="5">
            <template #title>
              <el-icon><Message /></el-icon>
              <span v-show="sidebarOpened || !isMobile">办公自动化</span>
            </template>
            <el-menu-item index="/office/notice">公告</el-menu-item>
            <el-menu-item index="/office/mail">邮件</el-menu-item>
          </el-sub-menu>
          <el-menu-item v-if="hasSidebar('profile')" index="/profile">
            <el-icon><UserFilled /></el-icon>
            <span v-show="sidebarOpened || !isMobile">个人中心</span>
          </el-menu-item>
          <el-menu-item v-if="hasSidebar('settings')" index="/settings">
            <el-icon><Settings /></el-icon>
            <span v-show="sidebarOpened || !isMobile">系统设置</span>
          </el-menu-item>
        </el-menu>
      </el-aside>
    </transition>
    
    <div 
      v-if="isMobile && sidebarOpened" 
      class="sidebar-mask"
      @click="closeSidebar"
    ></div>

    <el-container class="main-container">
      <el-header class="header">
        <div class="header-left">
          <el-icon class="toggle-btn" @click="toggleSidebar">
            <Menu v-if="isMobile" />
            <Expand v-else-if="!sidebarOpened" />
            <Fold v-else />
          </el-icon>
          <div class="role-selector" v-show="!isMobile">
            <el-select 
              v-model="selectedRole" 
              class="role-select"
              @change="handleRoleChange"
              placeholder="选择角色"
            >
              <el-option label="管理员" value="admin" />
              <el-option label="实验员" value="technician" />
              <el-option label="工程师" value="engineer" />
              <el-option label="科长" value="sectionChief" />
              <el-option label="经理" value="manager" />
            </el-select>
          </div>
        </div>
        <div class="header-right">
          <el-dropdown @command="handleCommand">
            <span class="user-info">
              <el-avatar :size="isMobile ? 28 : 32" icon="UserFilled" />
              <span class="username" v-show="!isMobile">{{ currentRoleName }}</span>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="profile">个人中心</el-dropdown-item>
                <el-dropdown-item command="settings">系统设置</el-dropdown-item>
                <el-dropdown-item divided command="logout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>
      <el-main class="main-content">
        <router-view :key="route.path" />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { computed, ref, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore, useSystemStore } from '@/store'
import { ElMessageBox, ElMessage } from 'element-plus'
import { roles } from '@/data/roles'
import { 
  DataAnalysis, Document, Box, Coin, Message, UserFilled, Setting,
  Expand, Fold, Menu 
} from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const systemStore = useSystemStore()

const selectedRole = ref(userStore.role)
const isMobile = ref(false)

const sidebarOpened = computed(() => systemStore.sidebarOpened)
const activeMenu = computed(() => route.path)
const currentRoleName = computed(() => roles[userStore.role]?.name || '管理员')

const sidebarWidth = computed(() => {
  if (isMobile.value) {
    return '240px'
  }
  return sidebarOpened.value ? '200px' : '60px'
})

const checkMobile = () => {
  isMobile.value = window.innerWidth < 768
  if (isMobile.value && !sidebarOpened.value) {
    systemStore.closeSidebar()
  }
}

const hasSidebar = (module) => {
  return userStore.currentRoleConfig.sidebar?.includes(module)
}

const toggleSidebar = () => {
  systemStore.toggleSidebar()
}

const closeSidebar = () => {
  systemStore.closeSidebar()
}

const handleRoleChange = (newRole) => {
  userStore.setRole(newRole)
  ElMessage.success(`已切换为${roles[newRole]?.name || newRole}`)
}

const handleCommand = (command) => {
  if (command === 'profile') {
    router.push('/profile')
    if (isMobile.value) {
      closeSidebar()
    }
  } else if (command === 'settings') {
    router.push('/settings')
    if (isMobile.value) {
      closeSidebar()
    }
  } else if (command === 'logout') {
    ElMessageBox.confirm('确定要退出登录吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(() => {
      localStorage.removeItem('user')
      localStorage.removeItem('role')
      ElMessage.success('退出成功')
      router.push('/login')
    })
  }
}

watch(selectedRole, (newVal) => {
  userStore.setRole(newVal)
})

watch(isMobile, (val) => {
  if (!val) {
    systemStore.toggleSidebar()
  }
})

watch(() => route.path, () => {
  if (isMobile.value) {
    closeSidebar()
  }
})

onMounted(() => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
})
</script>

<style scoped>
.layout-container {
  height: 100vh;
  display: flex;
}

.sidebar {
  background: linear-gradient(180deg, #FFF0F0 0%, #FFE4E6 50%, #E8D5E8 100%);
  overflow-x: hidden;
  border-right: 1px solid rgba(255, 181, 186, 0.3);
  transition: width 0.3s ease;
  flex-shrink: 0;
}

.sidebar-mobile {
  position: fixed;
  left: 0;
  top: 0;
  height: 100vh;
  z-index: 1000;
  box-shadow: 2px 0 20px rgba(0, 0, 0, 0.1);
}

.sidebar-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
}

.sidebar-enter-active,
.sidebar-leave-active {
  transition: transform 0.3s ease;
}

.sidebar-enter-from,
.sidebar-leave-to {
  transform: translateX(-100%);
}

.logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #5D4E6D;
  font-size: 18px;
  font-weight: bold;
  background: linear-gradient(135deg, #FFB5BA 0%, #E8D5E8 100%);
  margin: 10px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(255, 181, 186, 0.3);
  overflow: hidden;
}

.logo-icon {
  font-size: 24px;
}

.sidebar-menu {
  border-right: none;
  background: transparent;
}

.sidebar-menu :deep(.el-menu-item),
.sidebar-menu :deep(.el-sub-menu__title) {
  color: #5D4E6D;
  font-size: 14px;
  padding-left: 20px !important;
}

.sidebar-menu :deep(.el-menu-item:hover),
.sidebar-menu :deep(.el-sub-menu__title:hover) {
  background: rgba(255, 181, 186, 0.3);
  color: #E57373;
}

.sidebar-menu :deep(.el-menu-item.is-active),
.sidebar-menu :deep(.el-sub-menu.is-active .el-sub-menu__title) {
  background: linear-gradient(135deg, #FFB5BA 0%, #E8D5E8 100%);
  color: #5D4E6D;
  font-weight: 600;
}

.main-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  box-shadow: 0 4px 20px rgba(255, 181, 186, 0.15);
  padding: 0 16px;
  height: 60px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.toggle-btn {
  font-size: 28px;
  cursor: pointer;
  color: #5D4E6D;
  padding: 12px;
  border-radius: 12px;
  transition: all 0.3s;
  background: linear-gradient(135deg, #FFF0F0 0%, #FFE4E6 100%);
}

.toggle-btn:hover {
  background: linear-gradient(135deg, #FFB5BA 0%, #E8D5E8 100%);
  transform: scale(1.1);
}

.role-selector {
  position: relative;
}

.role-select {
  width: 120px;
  font-size: 13px;
}

.header-right {
  display: flex;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  color: #5D4E6D;
}

.username {
  font-size: 14px;
}

.main-content {
  background: linear-gradient(135deg, #FFF8E1 0%, #FFECB3 30%, #E8D5E8 60%, #E3F2FD 100%);
  padding: 16px;
  overflow-y: auto;
}

@media screen and (max-width: 768px) {
  .layout-container {
    flex-direction: column;
  }
  
  .sidebar {
    position: fixed;
    left: 0;
    top: 60px;
    height: calc(100vh - 60px);
    z-index: 1000;
  }
  
  .header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 998;
    padding: 0 12px;
  }
  
  .main-content {
    margin-top: 60px;
    padding: 12px;
    height: calc(100vh - 60px);
  }
  
  .logo {
    font-size: 16px;
  }
  
  .sidebar-menu :deep(.el-menu-item),
  .sidebar-menu :deep(.el-sub-menu__title) {
    font-size: 16px;
    padding: 14px 20px !important;
  }
}
</style>