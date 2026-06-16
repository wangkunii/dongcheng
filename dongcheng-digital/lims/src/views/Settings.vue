<template>
  <div class="settings-container">
    <div class="settings-content">
      <div class="section">
        <h3 class="section-title">🔔 通知设置</h3>
        <div class="setting-items">
          <div class="setting-item">
            <div class="setting-info">
              <span class="setting-label">系统通知</span>
              <span class="setting-desc">接收系统重要通知和公告</span>
            </div>
            <el-switch v-model="notificationSettings.system" />
          </div>
          <div class="setting-item">
            <div class="setting-info">
              <span class="setting-label">任务提醒</span>
              <span class="setting-desc">接收任务分配和状态变更提醒</span>
            </div>
            <el-switch v-model="notificationSettings.task" />
          </div>
          <div class="setting-item">
            <div class="setting-info">
              <span class="setting-label">飞书推送</span>
              <span class="setting-desc">通过飞书接收通知推送</span>
            </div>
            <el-switch v-model="notificationSettings.feishu" />
          </div>
          <div class="setting-item">
            <div class="setting-info">
              <span class="setting-label">邮件通知</span>
              <span class="setting-desc">通过邮件接收重要通知</span>
            </div>
            <el-switch v-model="notificationSettings.email" />
          </div>
        </div>
      </div>
      
      <div class="section">
        <h3 class="section-title">🎨 界面设置</h3>
        <div class="setting-items">
          <div class="setting-item">
            <div class="setting-info">
              <span class="setting-label">主题模式</span>
              <span class="setting-desc">选择界面主题颜色</span>
            </div>
            <el-select v-model="interfaceSettings.theme" class="theme-select">
              <el-option label="马卡龙配色" value="macaron" />
              <el-option label="经典蓝" value="classic" />
              <el-option label="简约白" value="simple" />
            </el-select>
          </div>
          <div class="setting-item">
            <div class="setting-info">
              <span class="setting-label">字体大小</span>
              <span class="setting-desc">调整界面文字大小</span>
            </div>
            <el-select v-model="interfaceSettings.fontSize" class="font-select">
              <el-option label="小号" value="small" />
              <el-option label="默认" value="medium" />
              <el-option label="大号" value="large" />
            </el-select>
          </div>
          <div class="setting-item">
            <div class="setting-info">
              <span class="setting-label">侧边栏折叠</span>
              <span class="setting-desc">默认折叠侧边导航栏</span>
            </div>
            <el-switch v-model="interfaceSettings.sidebarCollapse" />
          </div>
        </div>
      </div>
      
      <div class="section">
        <h3 class="section-title">⏰ 工作设置</h3>
        <div class="setting-items">
          <div class="setting-item">
            <div class="setting-info">
              <span class="setting-label">工作时间</span>
              <span class="setting-desc">设置日常工作时间段</span>
            </div>
            <div class="time-range">
              <el-time-picker v-model="workSettings.startTime" format="HH:mm" />
              <span class="time-separator">至</span>
              <el-time-picker v-model="workSettings.endTime" format="HH:mm" />
            </div>
          </div>
          <div class="setting-item">
            <div class="setting-info">
              <span class="setting-label">任务提醒时间</span>
              <span class="setting-desc">任务截止前多久提醒</span>
            </div>
            <el-select v-model="workSettings.reminderTime">
              <el-option label="15分钟前" value="15" />
              <el-option label="30分钟前" value="30" />
              <el-option label="1小时前" value="60" />
              <el-option label="2小时前" value="120" />
            </el-select>
          </div>
          <div class="setting-item">
            <div class="setting-info">
              <span class="setting-label">自动保存</span>
              <span class="setting-desc">自动保存表单数据</span>
            </div>
            <el-switch v-model="workSettings.autoSave" />
          </div>
        </div>
      </div>
      
      <div class="section">
        <h3 class="section-title">🔒 安全设置</h3>
        <div class="setting-items">
          <div class="setting-item">
            <div class="setting-info">
              <span class="setting-label">登录密码有效期</span>
              <span class="setting-desc">设置密码过期时间</span>
            </div>
            <el-select v-model="securitySettings.passwordExpire">
              <el-option label="30天" value="30" />
              <el-option label="60天" value="60" />
              <el-option label="90天" value="90" />
              <el-option label="永不过期" value="0" />
            </el-select>
          </div>
          <div class="setting-item">
            <div class="setting-info">
              <span class="setting-label">登录失败锁定</span>
              <span class="setting-desc">登录失败多次后锁定账户</span>
            </div>
            <el-switch v-model="securitySettings.loginLock" />
          </div>
          <div class="setting-item">
            <div class="setting-info">
              <span class="setting-label">双重认证</span>
              <span class="setting-desc">登录时需要额外验证</span>
            </div>
            <el-switch v-model="securitySettings.twoFactor" />
          </div>
        </div>
      </div>
      
      <div class="action-buttons">
        <el-button type="primary" @click="saveSettings">
          <span>💾</span> 保存设置
        </el-button>
        <el-button @click="resetSettings">
          <span>🔄</span> 恢复默认
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const notificationSettings = reactive({
  system: true,
  task: true,
  feishu: true,
  email: false
})

const interfaceSettings = reactive({
  theme: 'macaron',
  fontSize: 'medium',
  sidebarCollapse: false
})

const workSettings = reactive({
  startTime: '08:30',
  endTime: '17:30',
  reminderTime: '30',
  autoSave: true
})

const securitySettings = reactive({
  passwordExpire: '90',
  loginLock: true,
  twoFactor: false
})

const saveSettings = () => {
  alert('设置已保存！')
}

const resetSettings = () => {
  notificationSettings.system = true
  notificationSettings.task = true
  notificationSettings.feishu = true
  notificationSettings.email = false
  
  interfaceSettings.theme = 'macaron'
  interfaceSettings.fontSize = 'medium'
  interfaceSettings.sidebarCollapse = false
  
  workSettings.startTime = '08:30'
  workSettings.endTime = '17:30'
  workSettings.reminderTime = '30'
  workSettings.autoSave = true
  
  securitySettings.passwordExpire = '90'
  securitySettings.loginLock = true
  securitySettings.twoFactor = false
  
  alert('已恢复默认设置！')
}
</script>

<style scoped>
.settings-container {
  padding: 24px;
}

.settings-content {
  max-width: 800px;
  margin: 0 auto;
}

.section {
  background: white;
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: 0 4px 20px rgba(255, 181, 186, 0.1);
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #5D4E6D;
  margin-bottom: 20px;
}

.setting-items {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: #FAFAFA;
  border-radius: 12px;
}

.setting-info {
  flex: 1;
}

.setting-label {
  display: block;
  font-size: 15px;
  font-weight: 500;
  color: #5D4E6D;
  margin-bottom: 4px;
}

.setting-desc {
  font-size: 13px;
  color: #90A4AE;
}

.time-range {
  display: flex;
  align-items: center;
  gap: 12px;
}

.time-separator {
  color: #B0BEC5;
}

.theme-select, .font-select {
  width: 160px;
}

.action-buttons {
  display: flex;
  gap: 16px;
  justify-content: flex-end;
}

.action-buttons :deep(.el-button) {
  padding: 12px 32px;
  border-radius: 20px;
}

.action-buttons :deep(.el-button--primary) {
  background: linear-gradient(135deg, #FFB5BA 0%, #E8D5E8 100%);
  border: none;
  color: #5D4E6D;
}

:deep(.el-switch__core) {
  border-radius: 20px;
}

:deep(.el-switch__label) {
  color: #7D6E8D;
}
</style>