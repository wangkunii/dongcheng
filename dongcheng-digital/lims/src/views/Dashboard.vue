<template>
  <div class="dashboard-container">
    <!-- 智能助手与通知合并区域 -->
    <div class="smart-panel">
      <div class="panel-tabs">
        <button 
          class="tab-btn" 
          :class="{ active: activePanel === 'assistant' }"
          @click="activePanel = 'assistant'"
        >
          🤖 智能助手
        </button>
        <button 
          class="tab-btn" 
          :class="{ active: activePanel === 'notifications' }"
          @click="activePanel = 'notifications'"
        >
          🔔 通知
          <span v-if="unreadCount > 0" class="tab-badge">{{ unreadCount }}</span>
        </button>
      </div>
      
      <!-- 智能助手内容 -->
      <div v-show="activePanel === 'assistant'" class="panel-content assistant-content">
        <div class="banner-content">
          <div class="banner-icon">🤖</div>
          <div class="banner-info">
            <h3 class="banner-title">智能助手提醒</h3>
            <p class="banner-text">您有 
              <span 
                class="highlight clickable" 
                @click="navigateTo('/business/task')"
              >{{ urgentTasks }}</span> 项紧急任务待处理，建议优先完成
              <span 
                v-if="firstTask" 
                class="highlight clickable" 
                @click="navigateTo('/business/task')"
              >{{ firstTask }}</span>
            </p>
          </div>
          <button class="chat-btn" @click="openAIHelper">
            <span class="chat-icon">💬</span>
            <span>问AI</span>
          </button>
        </div>
      </div>

      <!-- 通知内容 -->
      <div v-show="activePanel === 'notifications'" class="panel-content notifications-content">
        <div class="notification-list">
          <div 
            class="notification-item" 
            v-for="(notification, index) in notifications" 
            :key="index" 
            :class="{ 'unread': !notification.read }" 
            @click="handleNotificationClick(notification)"
          >
            <span class="notification-icon">{{ notification.icon }}</span>
            <div class="notification-content">
              <div class="notification-title">{{ notification.title }}</div>
              <div class="notification-time">{{ notification.time }}</div>
            </div>
            <div class="notification-arrow">→</div>
          </div>
        </div>
        <div class="notification-footer">
          <button class="footer-btn" @click="markAllRead">全部标为已读</button>
        </div>
      </div>
    </div>

    <!-- 统计卡片 -->
    <div class="stats-grid">
      <div 
        class="stat-card" 
        v-for="stat in stats" 
        :key="stat.label" 
        :class="stat.colorClass" 
        @click="navigateTo(stat.path)"
      >
        <div class="stat-icon">{{ stat.icon }}</div>
        <div class="stat-content">
          <div class="stat-value">{{ stat.value }}</div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
        <div class="stat-arrow">→</div>
      </div>
    </div>

    <!-- 主内容区 -->
    <div class="main-content">
      <!-- 我的任务流程 -->
      <div class="content-card">
        <div class="card-header">
          <h3 class="card-title">📋 我的任务流程</h3>
          <button class="view-all-btn" @click="navigateTo('/business/task')">查看全部</button>
        </div>
        <div class="task-list">
          <div 
            class="task-item" 
            v-for="task in tasks" 
            :key="task.id" 
            :class="{ 'current-task': task.isCurrent }"
            @click="navigateTo('/business/task')"
          >
            <div class="task-indicator" :class="task.statusClass"></div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">{{ task.title }}</span>
                <el-tag :type="task.tagType" size="small">{{ task.status }}</el-tag>
              </div>
              <div class="task-meta">
                <span class="task-assignee">👤 {{ task.assignee }}</span>
                <span class="task-time">⏰ {{ task.time }}</span>
              </div>
              <div v-if="task.isCurrent" class="current-hint">
                <span>✨ 当前步骤 - 点击处理</span>
              </div>
            </div>
            <div class="task-arrow">→</div>
          </div>
        </div>
      </div>

      <!-- AI智能建议 -->
      <div class="content-card">
        <div class="card-header">
          <h3 class="card-title">💡 AI智能建议</h3>
        </div>
        <div class="suggestion-list">
          <div 
            class="suggestion-item" 
            v-for="(suggestion, index) in suggestions" 
            :key="index" 
            @click="navigateTo(suggestion.path)"
          >
            <div class="suggestion-icon">{{ suggestion.icon }}</div>
            <div class="suggestion-content">
              <div class="suggestion-title">{{ suggestion.title }}</div>
              <div class="suggestion-desc">{{ suggestion.description }}</div>
            </div>
            <div class="suggestion-arrow">→</div>
          </div>
        </div>
      </div>

      <!-- 图表区域 -->
      <div class="charts-row">
        <div class="content-card chart-card">
          <div class="card-header">
            <h3 class="card-title">📈 检测项目趋势（按类型）</h3>
          </div>
          <div ref="trendChart" class="chart-container"></div>
        </div>
        <div class="content-card chart-card">
          <div class="card-header">
            <h3 class="card-title">🥧 任务分布（按产品类别）</h3>
          </div>
          <div ref="pieChart" class="chart-container"></div>
        </div>
      </div>

      <!-- 快速操作 -->
      <div class="quick-actions">
        <h3 class="actions-title">⚡ 快速操作</h3>
        <div class="actions-grid">
          <button 
            class="action-btn" 
            v-for="action in quickActions" 
            :key="action.label" 
            :style="{ background: action.bgColor }" 
            @click="navigateTo(action.path)"
          >
            <span class="action-icon">{{ action.icon }}</span>
            <span class="action-label">{{ action.label }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- AI助手弹窗 -->
    <div class="modal-overlay" v-if="showAI" @click.self="closeAI">
      <div class="ai-modal">
        <div class="modal-header">
          <h3>🤖 智能助手</h3>
          <button class="close-btn" @click="closeAI">×</button>
        </div>
        <div class="chat-container">
          <div class="chat-messages">
            <div class="message bot" v-for="(msg, index) in chatMessages" :key="index">
              <span class="msg-avatar">{{ msg.avatar }}</span>
              <span class="msg-text">{{ msg.text }}</span>
            </div>
          </div>
          <div class="chat-input">
            <input v-model="aiInput" placeholder="问问AI下一步该做什么..." @keyup.enter="sendMessage" />
            <button class="send-btn" @click="sendMessage">发送</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store'
import * as echarts from 'echarts'

const router = useRouter()
const userStore = useUserStore()

const showAI = ref(false)
const aiInput = ref('')
const chatMessages = ref([{ avatar: '🤖', text: '您好！我是您的智能助手，请问有什么可以帮助您的？' }])
const activePanel = ref('assistant')

const trendChart = ref(null)
const pieChart = ref(null)
let trendChartInstance = null
let pieChartInstance = null

const stats = computed(() => userStore.currentRoleConfig.stats)
const tasks = computed(() => userStore.currentRoleConfig.tasks)
const suggestions = computed(() => userStore.currentRoleConfig.suggestions)
const notifications = ref([...userStore.currentRoleConfig.notifications])
const quickActions = computed(() => userStore.currentRoleConfig.quickActions)

const urgentTasks = computed(() => tasks.value.filter(t => t.statusClass === 'status-current').length)
const unreadCount = computed(() => notifications.value.filter(n => !n.read).length)
const firstTask = computed(() => {
  const current = tasks.value.find(t => t.isCurrent)
  return current ? current.title.split(' - ')[0] : ''
})

const navigateTo = (path) => {
  router.push(path)
}

const openAIHelper = () => {
  showAI.value = true
}

const closeAI = () => {
  showAI.value = false
}

const sendMessage = () => {
  if (!aiInput.value.trim()) return
  chatMessages.value.push({ avatar: '👤', text: aiInput.value })
  
  setTimeout(() => {
    const responses = [
      '根据您的当前任务状态，建议您先处理最紧急的任务。',
      `您今日共有${tasks.value.length}项待办任务，需要我帮您安排时间吗？`,
      '检测任务趋势显示本月任务量有所增加，是否需要调整资源配置？',
      '已为您分析，下一步最关键的是完成当前任务。'
    ]
    chatMessages.value.push({ avatar: '🤖', text: responses[Math.floor(Math.random() * responses.length)] })
  }, 500)
  
  aiInput.value = ''
}

const handleNotificationClick = (notification) => {
  notification.read = true
  if (notification.path) {
    router.push(notification.path)
  }
}

const markAsRead = (notification) => {
  notification.read = true
}

const markAllRead = () => {
  notifications.value.forEach(n => n.read = true)
}

const openNotificationCenter = () => {
  console.log('打开通知中心')
}

const initCharts = () => {
  if (trendChart.value) {
    if (trendChartInstance) {
      trendChartInstance.dispose()
    }
    trendChartInstance = echarts.init(trendChart.value)
    trendChartInstance.setOption({
      tooltip: { trigger: 'axis' },
      legend: { data: ['安规测试', 'EMC测试', '可靠性测试'], textStyle: { color: '#5D4E6D' } },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: { type: 'category', data: ['1月', '2月', '3月', '4月', '5月', '6月'], axisLabel: { color: '#7D6E8D' } },
      yAxis: { type: 'value', axisLabel: { color: '#7D6E8D' } },
      series: [
        { name: '安规测试', type: 'bar', data: [45, 52, 58, 65, 72, 80], itemStyle: { color: '#FFB5BA', borderRadius: [4, 4, 0, 0] } },
        { name: 'EMC测试', type: 'bar', data: [38, 45, 52, 58, 65, 72], itemStyle: { color: '#C8E6C9', borderRadius: [4, 4, 0, 0] } },
        { name: '可靠性测试', type: 'bar', data: [28, 35, 42, 48, 55, 62], itemStyle: { color: '#B5D8EB', borderRadius: [4, 4, 0, 0] } }
      ]
    })
  }

  if (pieChart.value) {
    if (pieChartInstance) {
      pieChartInstance.dispose()
    }
    pieChartInstance = echarts.init(pieChart.value)
    pieChartInstance.setOption({
      tooltip: { trigger: 'item' },
      legend: { bottom: 10, textStyle: { color: '#5D4E6D' } },
      series: [{
        type: 'pie',
        radius: ['45%', '70%'],
        itemStyle: { borderRadius: 10, borderColor: '#fff', borderWidth: 2 },
        data: [
          { value: 35, name: '电动工具', itemStyle: { color: '#FFB5BA' } },
          { value: 28, name: '园林工具', itemStyle: { color: '#C8E6C9' } },
          { value: 20, name: '家用电器', itemStyle: { color: '#FFECB3' } },
          { value: 10, name: '机电产品', itemStyle: { color: '#B5D8EB' } },
          { value: 7, name: '其他产品', itemStyle: { color: '#E8D5E8' } }
        ]
      }]
    })
  }
}

const handleResize = () => {
  if (trendChartInstance) {
    trendChartInstance.resize()
  }
  if (pieChartInstance) {
    pieChartInstance.resize()
  }
}

onMounted(() => {
  notifications.value = [...userStore.currentRoleConfig.notifications]
  
  nextTick(() => {
    initCharts()
  })
  
  window.addEventListener('resize', handleResize)
})
</script>

<style scoped>
.dashboard-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #FFF8E1 0%, #FFECB3 30%, #E8D5E8 60%, #E3F2FD 100%);
  padding: 24px;
}

.smart-panel {
  background: white;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(255, 181, 186, 0.3);
  overflow: hidden;
  margin-bottom: 24px;
}

.panel-tabs {
  display: flex;
  background: linear-gradient(135deg, #FFF0F0 0%, #FFE4E6 100%);
  padding: 8px;
  gap: 8px;
}

.tab-btn {
  flex: 1;
  padding: 12px 20px;
  border: none;
  border-radius: 10px;
  background: transparent;
  font-size: 14px;
  font-weight: 500;
  color: #5D4E6D;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.tab-btn.active {
  background: white;
  box-shadow: 0 2px 10px rgba(255, 181, 186, 0.2);
  color: #E57373;
}

.tab-badge {
  background: #FFB5BA;
  color: white;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 10px;
  font-weight: 600;
}

.panel-content {
  padding: 20px;
}

.assistant-content {
  background: linear-gradient(135deg, #FFF0F0 0%, #FFE4E6 50%, #F3E5F5 100%);
  border-radius: 0 0 16px 16px;
}

.banner-content {
  display: flex;
  align-items: center;
  gap: 20px;
}

.banner-icon {
  font-size: 48px;
}

.banner-info {
  flex: 1;
}

.banner-title {
  font-size: 18px;
  font-weight: 600;
  color: #5D4E6D;
  margin-bottom: 4px;
}

.banner-text {
  font-size: 14px;
  color: #7D6E8D;
}

.highlight {
  color: #E57373;
  font-weight: 600;
  font-size: 16px;
}

.highlight.clickable {
  cursor: pointer;
  text-decoration: underline;
  text-decoration-style: dashed;
}

.highlight.clickable:hover {
  color: #EF5350;
}

.chat-btn {
  background: white;
  border: none;
  border-radius: 30px;
  padding: 12px 24px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  color: #5D4E6D;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 15px rgba(255, 255, 255, 0.5);
}

.chat-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 255, 255, 0.7);
}

.chat-icon {
  font-size: 18px;
}

.notifications-content {
  max-height: 300px;
  overflow-y: auto;
}

.notification-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.notification-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  background: #FAFAFA;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s;
}

.notification-item:hover {
  background: #F5F5F5;
  transform: translateX(5px);
}

.notification-item.unread {
  background: linear-gradient(135deg, #FFF0F0 0%, #FFE4E6 100%);
  border-left: 4px solid #FFB5BA;
}

.notification-icon {
  font-size: 20px;
}

.notification-content {
  flex: 1;
}

.notification-title {
  font-size: 14px;
  color: #5D4E6D;
  font-weight: 500;
  margin-bottom: 4px;
}

.notification-time {
  font-size: 12px;
  color: #90A4AE;
}

.notification-arrow {
  font-size: 18px;
  color: #B0BEC5;
}

.notification-footer {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #F0F0F0;
}

.footer-btn {
  background: none;
  border: none;
  color: #7D6E8D;
  font-size: 13px;
  cursor: pointer;
}

.footer-btn:hover {
  color: #5D4E6D;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.stat-card {
  background: white;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
  overflow: hidden;
  border-left: 4px solid transparent;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 32px rgba(255, 181, 186, 0.2);
}

.stat-pink {
  background: linear-gradient(135deg, #FFF0F0 0%, #FFE4E6 100%);
  border-left-color: #FFB5BA;
}

.stat-green {
  background: linear-gradient(135deg, #F0FFF4 0%, #E6FFFA 100%);
  border-left-color: #C8E6C9;
}

.stat-yellow {
  background: linear-gradient(135deg, #FFFDE7 0%, #FFF9C4 100%);
  border-left-color: #FFECB3;
}

.stat-blue {
  background: linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%);
  border-left-color: #B5D8EB;
}

.stat-icon {
  font-size: 32px;
}

.stat-content {
  flex: 1;
}

.stat-value {
  font-size: 32px;
  font-weight: 700;
  color: #5D4E6D;
}

.stat-label {
  font-size: 13px;
  color: #7D6E8D;
}

.stat-arrow {
  font-size: 20px;
  color: #B0BEC5;
  transition: all 0.3s;
}

.stat-card:hover .stat-arrow {
  color: #5D4E6D;
  transform: translateX(5px);
}

.main-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.content-card {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(255, 181, 186, 0.1);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  color: #5D4E6D;
}

.view-all-btn {
  background: none;
  border: none;
  color: #FFB5BA;
  font-weight: 500;
  cursor: pointer;
  font-size: 14px;
}

.view-all-btn:hover {
  color: #E57373;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.task-item {
  display: flex;
  align-items: stretch;
  background: #FAFAFA;
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s;
  cursor: pointer;
}

.task-item:hover {
  background: #F5F5F5;
}

.current-task {
  background: linear-gradient(135deg, #FFF8E1 0%, #FFECB3 100%);
  border: 1px solid #FFE0B2;
}

.task-indicator {
  width: 4px;
}

.status-current {
  background: linear-gradient(180deg, #FFB5BA 0%, #FF8A80 100%);
}

.status-pending {
  background: linear-gradient(180deg, #B0BEC5 0%, #90A4AE 100%);
}

.task-content {
  flex: 1;
  padding: 16px;
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
}

.task-title {
  font-size: 14px;
  font-weight: 600;
  color: #5D4E6D;
  flex: 1;
  margin-right: 12px;
}

.task-meta {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: #90A4AE;
}

.current-hint {
  margin-top: 8px;
  font-size: 12px;
  color: #FF9800;
  font-weight: 500;
}

.task-arrow {
  display: flex;
  align-items: center;
  padding-right: 12px;
  color: #B0BEC5;
  font-size: 18px;
}

.suggestion-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.suggestion-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: linear-gradient(135deg, #FFF0F0 0%, #FFF8E1 100%);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s;
}

.suggestion-item:hover {
  transform: translateX(5px);
  box-shadow: 0 4px 15px rgba(255, 181, 186, 0.2);
}

.suggestion-icon {
  font-size: 28px;
}

.suggestion-content {
  flex: 1;
}

.suggestion-title {
  font-size: 14px;
  font-weight: 600;
  color: #5D4E6D;
  margin-bottom: 4px;
}

.suggestion-desc {
  font-size: 12px;
  color: #7D6E8D;
}

.suggestion-arrow {
  font-size: 18px;
  color: #B0BEC5;
}

.charts-row {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.chart-card {
  height: 350px;
}

.chart-container {
  height: calc(100% - 60px);
}

.quick-actions {
  grid-column: 1 / -1;
  background: white;
  border-radius: 16px;
  padding: 24px;
}

.actions-title {
  font-size: 18px;
  font-weight: 600;
  color: #5D4E6D;
  margin-bottom: 20px;
}

.actions-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;
}

.action-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 20px 16px;
  border: none;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 15px rgba(255, 181, 186, 0.15);
}

.action-btn:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(255, 181, 186, 0.3);
}

.action-icon {
  font-size: 28px;
}

.action-label {
  font-size: 13px;
  font-weight: 500;
  color: #5D4E6D;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.ai-modal {
  background: white;
  border-radius: 20px;
  width: 500px;
  max-height: 80vh;
  overflow: hidden;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  background: linear-gradient(135deg, #FFB5BA 0%, #E8D5E8 100%);
}

.modal-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: #5D4E6D;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  color: #5D4E6D;
  cursor: pointer;
}

.chat-container {
  height: 350px;
  display: flex;
  flex-direction: column;
}

.chat-messages {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
}

.message {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.msg-avatar {
  font-size: 24px;
}

.msg-text {
  background: #FAFAFA;
  padding: 12px 16px;
  border-radius: 16px;
  max-width: 80%;
  font-size: 14px;
  color: #5D4E6D;
}

.chat-input {
  display: flex;
  gap: 12px;
  padding: 16px 20px;
  border-top: 1px solid #F0F0F0;
}

.chat-input input {
  flex: 1;
  padding: 12px 16px;
  border: 2px solid #E8E8E8;
  border-radius: 24px;
  font-size: 14px;
  outline: none;
  transition: all 0.3s;
}

.chat-input input:focus {
  border-color: #FFB5BA;
}

.send-btn {
  background: linear-gradient(135deg, #FFB5BA 0%, #E8D5E8 100%);
  border: none;
  padding: 12px 24px;
  border-radius: 24px;
  color: #5D4E6D;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.send-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(255, 181, 186, 0.4);
}

@media (max-width: 1200px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .main-content {
    grid-template-columns: 1fr;
  }
  .charts-row {
    grid-template-columns: 1fr;
  }
  .actions-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 600px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
  .actions-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .ai-modal {
    width: 90%;
  }
  .banner-content {
    flex-direction: column;
    text-align: center;
  }
  .chat-btn {
    margin-top: 12px;
  }
}
</style>