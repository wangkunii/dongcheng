<template>
  <div class="smart-notification">
    <div class="notification-header">
      <h3>🔔 智能通知</h3>
      <div class="header-actions">
        <el-button type="text" size="small" @click="markAllRead">全部已读</el-button>
        <el-switch 
          v-model="pushEnabled" 
          active-text="飞书推送" 
          inactive-text="关闭推送"
          @change="togglePush"
        />
      </div>
    </div>

    <div class="notification-filters">
      <el-tabs v-model="activeTab" @tab-change="handleTabChange">
        <el-tab-pane label="全部" name="all">
          <span class="tab-badge" v-if="notifications.length">{{ notifications.length }}</span>
        </el-tab-pane>
        <el-tab-pane label="未读" name="unread">
          <span class="tab-badge unread-badge" v-if="unreadCount">{{ unreadCount }}</span>
        </el-tab-pane>
        <el-tab-pane label="任务" name="task">
          <span class="tab-badge" v-if="taskCount">{{ taskCount }}</span>
        </el-tab-pane>
        <el-tab-pane label="系统" name="system">
          <span class="tab-badge" v-if="systemCount">{{ systemCount }}</span>
        </el-tab-pane>
      </el-tabs>
    </div>

    <div class="notification-list">
      <div 
        v-for="(notification, index) in filteredNotifications" 
        :key="index"
        class="notification-item"
        :class="{ 
          unread: !notification.read,
          urgent: notification.priority === 'high'
        }"
        @click="markAsRead(notification)"
      >
        <div class="notification-icon">
          {{ getIcon(notification.type) }}
        </div>
        <div class="notification-content">
          <div class="notification-header-row">
            <h4>{{ notification.title }}</h4>
            <span class="priority-badge" :class="notification.priority">
              {{ getPriorityText(notification.priority) }}
            </span>
          </div>
          <p>{{ notification.description }}</p>
          <div class="notification-meta">
            <span>{{ notification.time }}</span>
            <span v-if="notification.source" class="source-tag">{{ notification.source }}</span>
          </div>
        </div>
        <div class="notification-action">
          <el-button 
            v-if="notification.action" 
            type="primary" 
            size="small"
            @click.stop="executeAction(notification)"
          >
            {{ notification.action.label }}
          </el-button>
        </div>
        <div class="notification-dot" v-if="!notification.read"></div>
      </div>

      <!-- 空状态 -->
      <div class="empty-state" v-if="filteredNotifications.length === 0">
        <div class="empty-icon">📬</div>
        <div class="empty-text">暂无通知</div>
      </div>
    </div>

    <!-- 飞书推送设置弹窗 -->
    <el-dialog title="飞书推送设置" :visible.sync="showPushSettings">
      <div class="push-settings">
        <div class="setting-item">
          <label>飞书机器人Webhook URL</label>
          <el-input 
            v-model="feishuWebhook" 
            placeholder="请输入飞书机器人Webhook地址"
          />
        </div>
        <div class="setting-item">
          <label>推送时机</label>
          <el-checkbox-group v-model="pushTriggers">
            <el-checkbox label="task_assigned">任务分配时</el-checkbox>
            <el-checkbox label="task_completed">任务完成时</el-checkbox>
            <el-checkbox label="contract_approved">合同审批通过</el-checkbox>
            <el-checkbox label="report_ready">报告已生成</el-checkbox>
          </el-checkbox-group>
        </div>
        <div class="setting-item">
          <label>推送格式</label>
          <el-radio-group v-model="pushFormat">
            <el-radio label="text">纯文本</el-radio>
            <el-radio label="card">卡片消息</el-radio>
          </el-radio-group>
        </div>
      </div>
      <template #footer>
        <el-button @click="showPushSettings = false">取消</el-button>
        <el-button type="primary" @click="savePushSettings">保存设置</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  notifications: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['mark-read', 'action'])

const activeTab = ref('all')
const pushEnabled = ref(true)
const showPushSettings = ref(false)
const feishuWebhook = ref('')
const pushTriggers = ref(['task_assigned', 'task_completed'])
const pushFormat = ref('card')

const unreadCount = computed(() => 
  props.notifications.filter(n => !n.read).length
)

const taskCount = computed(() => 
  props.notifications.filter(n => n.type === 'task').length
)

const systemCount = computed(() => 
  props.notifications.filter(n => n.type === 'system').length
)

const filteredNotifications = computed(() => {
  let result = [...props.notifications]
  
  if (activeTab.value === 'unread') {
    result = result.filter(n => !n.read)
  } else if (activeTab.value === 'task') {
    result = result.filter(n => n.type === 'task')
  } else if (activeTab.value === 'system') {
    result = result.filter(n => n.type === 'system')
  }
  
  return result.sort((a, b) => {
    if (a.priority === 'high' && b.priority !== 'high') return -1
    if (b.priority === 'high' && a.priority !== 'high') return 1
    return 0
  })
})

const getIcon = (type) => {
  const icons = {
    task: '📋',
    contract: '📝',
    sample: '📦',
    report: '📊',
    system: '⚙️',
    alert: '⚠️'
  }
  return icons[type] || '🔔'
}

const getPriorityText = (priority) => {
  const texts = {
    high: '紧急',
    medium: '重要',
    low: '一般'
  }
  return texts[priority] || '一般'
}

const handleTabChange = (tab) => {
  activeTab.value = tab
}

const markAsRead = (notification) => {
  notification.read = true
  emit('mark-read', notification)
}

const markAllRead = () => {
  props.notifications.forEach(n => {
    n.read = true
  })
}

const togglePush = (enabled) => {
  if (enabled) {
    showPushSettings.value = true
  }
}

const executeAction = (notification) => {
  emit('action', notification.action)
}

const savePushSettings = () => {
  showPushSettings.value = false
  // 保存到本地存储
  localStorage.setItem('feishuWebhook', feishuWebhook.value)
  localStorage.setItem('pushTriggers', JSON.stringify(pushTriggers.value))
  localStorage.setItem('pushFormat', pushFormat.value)
}
</script>

<style scoped>
.smart-notification {
  background: white;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 4px 20px rgba(255, 181, 186, 0.1);
}

.notification-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.notification-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: #5D4E6D;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 15px;
}

.notification-filters {
  margin-bottom: 16px;
}

.tab-badge {
  background: #E8E8E8;
  color: #666;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 10px;
  margin-left: 5px;
}

.tab-badge.unread-badge {
  background: #FF6B6B;
  color: white;
}

.notification-list {
  max-height: 400px;
  overflow-y: auto;
}

.notification-item {
  display: flex;
  align-items: flex-start;
  padding: 15px;
  border-radius: 12px;
  margin-bottom: 10px;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
  background: #FAFAFA;
}

.notification-item:hover {
  background: #F0F0F0;
}

.notification-item.unread {
  background: linear-gradient(135deg, #FFF5F5 0%, #FFF0F0 100%);
  border-left: 3px solid #FFB5BA;
}

.notification-item.urgent {
  background: linear-gradient(135deg, #FFF0F0 0%, #FFE4E6 100%);
  border-left: 3px solid #FF6B6B;
}

.notification-icon {
  font-size: 28px;
  margin-right: 12px;
}

.notification-content {
  flex: 1;
}

.notification-header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.notification-content h4 {
  font-size: 14px;
  font-weight: 600;
  color: #5D4E6D;
}

.notification-content p {
  font-size: 13px;
  color: #7D6E8D;
  line-height: 1.5;
  margin-bottom: 8px;
}

.notification-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  color: #999;
}

.source-tag {
  background: #E8E8E8;
  padding: 2px 8px;
  border-radius: 8px;
  font-size: 11px;
}

.priority-badge {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 8px;
}

.priority-badge.high {
  background: #FFEBEE;
  color: #C62828;
}

.priority-badge.medium {
  background: #FFF3E0;
  color: #EF6C00;
}

.priority-badge.low {
  background: #E3F2FD;
  color: #1976D2;
}

.notification-action {
  margin-left: 12px;
}

.notification-dot {
  position: absolute;
  top: 15px;
  right: 15px;
  width: 8px;
  height: 8px;
  background: #FF6B6B;
  border-radius: 50%;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 15px;
}

.empty-text {
  color: #999;
  font-size: 14px;
}

.push-settings {
  padding: 10px;
}

.setting-item {
  margin-bottom: 20px;
}

.setting-item label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #5D4E6D;
  margin-bottom: 10px;
}
</style>