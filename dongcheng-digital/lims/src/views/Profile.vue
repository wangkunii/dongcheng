<template>
  <div class="profile-container">
    <div class="profile-header">
      <div class="user-info">
        <el-avatar :size="100" icon="UserFilled" class="avatar" />
        <div class="user-detail">
          <h2 class="username">{{ user.name }}</h2>
          <p class="user-role">{{ user.role }}</p>
          <p class="login-time">最后登录：{{ user.lastLogin }}</p>
        </div>
      </div>
    </div>
    
    <div class="profile-content">
      <div class="section">
        <h3 class="section-title">📋 基本信息</h3>
        <div class="info-grid">
          <div class="info-item">
            <span class="info-label">用户名</span>
            <span class="info-value">{{ user.username }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">姓名</span>
            <span class="info-value">{{ user.name }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">部门</span>
            <span class="info-value">{{ user.department }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">职位</span>
            <span class="info-value">{{ user.position }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">邮箱</span>
            <span class="info-value">{{ user.email }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">电话</span>
            <span class="info-value">{{ user.phone }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">入职日期</span>
            <span class="info-value">{{ user.joinDate }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">状态</span>
            <span class="info-value status-active">在职</span>
          </div>
        </div>
      </div>
      
      <div class="section">
        <h3 class="section-title">📊 工作统计</h3>
        <div class="stats-grid">
          <div class="stat-card stat-pink">
            <div class="stat-icon">📋</div>
            <div class="stat-content">
              <div class="stat-value">156</div>
              <div class="stat-label">已完成任务</div>
            </div>
          </div>
          <div class="stat-card stat-green">
            <div class="stat-icon">✅</div>
            <div class="stat-content">
              <div class="stat-value">98%</div>
              <div class="stat-label">完成率</div>
            </div>
          </div>
          <div class="stat-card stat-yellow">
            <div class="stat-icon">⭐</div>
            <div class="stat-content">
              <div class="stat-value">4.9</div>
              <div class="stat-label">满意度</div>
            </div>
          </div>
          <div class="stat-card stat-blue">
            <div class="stat-icon">🏆</div>
            <div class="stat-content">
              <div class="stat-value">5</div>
              <div class="stat-label">优秀员工</div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="section">
        <h3 class="section-title">📈 近期任务</h3>
        <div class="task-list">
          <div class="task-item" v-for="task in recentTasks" :key="task.id">
            <div class="task-indicator" :class="task.statusClass"></div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">{{ task.title }}</span>
                <el-tag :type="task.tagType" size="small">{{ task.status }}</el-tag>
              </div>
              <div class="task-meta">
                <span>{{ task.time }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="action-buttons">
        <el-button type="primary" @click="editProfile">
          <span>✏️</span> 编辑资料
        </el-button>
        <el-button @click="changePassword">
          <span>🔒</span> 修改密码
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const user = reactive({
  username: 'admin',
  name: '张管理员',
  role: '超级管理员',
  department: '技术部',
  position: '系统管理员',
  email: 'admin@dongcheng.com',
  phone: '13800138000',
  joinDate: '2026-01-15',
  lastLogin: '2026-05-25 09:30'
})

const recentTasks = [
  { id: 1, title: '合同评审 HT2026001 - 东成电子委托', status: '待处理', statusClass: 'status-current', tagType: 'danger', time: '2026-05-25' },
  { id: 2, title: '设备校准计划制定', status: '进行中', statusClass: 'status-progress', tagType: 'warning', time: '2026-05-24' },
  { id: 3, title: '内审报告审核', status: '已完成', statusClass: 'status-done', tagType: 'success', time: '2026-05-23' },
  { id: 4, title: '样品登记 S20260023', status: '已完成', statusClass: 'status-done', tagType: 'success', time: '2026-05-22' }
]

const editProfile = () => {
  alert('编辑资料功能')
}

const changePassword = () => {
  alert('修改密码功能')
}
</script>

<style scoped>
.profile-container {
  padding: 24px;
}

.profile-header {
  background: linear-gradient(135deg, #FFB5BA 0%, #E8D5E8 50%, #B5D8EB 100%);
  border-radius: 20px;
  padding: 30px;
  margin-bottom: 24px;
  box-shadow: 0 8px 32px rgba(255, 181, 186, 0.3);
}

.user-info {
  display: flex;
  align-items: center;
  gap: 24px;
}

.avatar {
  background: white;
  box-shadow: 0 4px 15px rgba(255, 255, 255, 0.5);
}

.user-detail {
  color: #5D4E6D;
}

.username {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 8px;
}

.user-role {
  font-size: 16px;
  margin-bottom: 8px;
  opacity: 0.9;
}

.login-time {
  font-size: 14px;
  opacity: 0.7;
}

.profile-content {
  display: grid;
  gap: 24px;
}

.section {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(255, 181, 186, 0.1);
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #5D4E6D;
  margin-bottom: 20px;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.info-item {
  background: #FAFAFA;
  padding: 16px;
  border-radius: 12px;
}

.info-label {
  display: block;
  font-size: 12px;
  color: #90A4AE;
  margin-bottom: 4px;
}

.info-value {
  font-size: 14px;
  color: #5D4E6D;
  font-weight: 500;
}

.status-active {
  color: #66BB6A;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  border-radius: 16px;
  border-left: 4px solid transparent;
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
  font-size: 28px;
  font-weight: 700;
  color: #5D4E6D;
}

.stat-label {
  font-size: 13px;
  color: #7D6E8D;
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
}

.task-indicator {
  width: 4px;
}

.status-current {
  background: linear-gradient(180deg, #FFB5BA 0%, #FF8A80 100%);
}

.status-progress {
  background: linear-gradient(180deg, #FFECB3 0%, #FFE082 100%);
}

.status-done {
  background: linear-gradient(180deg, #C8E6C9 0%, #81C784 100%);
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
  font-weight: 500;
  color: #5D4E6D;
  flex: 1;
}

.task-meta {
  font-size: 12px;
  color: #90A4AE;
}

.action-buttons {
  display: flex;
  gap: 16px;
  justify-content: flex-end;
}

.action-buttons :deep(.el-button) {
  padding: 10px 24px;
  border-radius: 20px;
}

.action-buttons :deep(.el-button--primary) {
  background: linear-gradient(135deg, #FFB5BA 0%, #E8D5E8 100%);
  border: none;
  color: #5D4E6D;
}

@media (max-width: 1200px) {
  .info-grid, .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .info-grid, .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .user-info {
    flex-direction: column;
    text-align: center;
  }
}
</style>