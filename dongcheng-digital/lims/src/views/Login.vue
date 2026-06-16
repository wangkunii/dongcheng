<template>
  <div class="login-container">
    <div class="login-wrapper">
      <div class="login-card">
        <div class="login-header">
          <div class="logo">
            <span class="logo-icon">🧪</span>
            <span class="logo-text">东成LIMS</span>
          </div>
          <h2 class="login-title">智能实验室信息管理系统</h2>
          <p class="login-subtitle">2026年度版本</p>
        </div>
        
        <el-form :model="loginForm" class="login-form" @submit.prevent="handleLogin">
          <el-form-item label="用户名" prop="username">
            <el-input 
              v-model="loginForm.username" 
              placeholder="请输入用户名"
              prefix-icon="User"
              size="large"
            />
          </el-form-item>
          
          <el-form-item label="密码" prop="password">
            <el-input 
              v-model="loginForm.password" 
              type="password" 
              placeholder="请输入密码"
              prefix-icon="Lock"
              size="large"
              @keyup.enter="handleLogin"
            />
          </el-form-item>
          
          <el-form-item label="角色" prop="role">
            <el-select 
              v-model="loginForm.role" 
              placeholder="请选择角色" 
              size="large"
              prefix-icon="UserFilled"
            >
              <el-option label="管理员" value="admin" />
              <el-option label="实验员" value="technician" />
              <el-option label="工程师" value="engineer" />
              <el-option label="科长" value="sectionChief" />
              <el-option label="经理" value="manager" />
            </el-select>
          </el-form-item>
          
          <el-form-item>
            <el-checkbox v-model="loginForm.rememberMe">记住我</el-checkbox>
          </el-form-item>
          
          <el-form-item>
            <el-button type="primary" class="login-btn" @click="handleLogin" size="large">
              登 录
            </el-button>
          </el-form-item>
        </el-form>
        
        <div class="login-footer">
          <span class="forgot-pwd">忘记密码？</span>
          <span class="copyright">© 2026 东成LIMS 智能实验室信息管理系统</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const loginForm = reactive({
  username: '',
  password: '',
  role: 'admin',
  rememberMe: false
})

const handleLogin = () => {
  if (!loginForm.username || !loginForm.password) {
    alert('请输入用户名和密码')
    return
  }
  
  localStorage.setItem('user', JSON.stringify({
    username: loginForm.username,
    role: loginForm.role,
    loginTime: new Date().toISOString()
  }))
  
  localStorage.setItem('role', loginForm.role)
  
  window.location.href = '/dashboard'
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #FFB5BA 0%, #E8D5E8 30%, #B5D8EB 60%, #C8E6C9 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.login-wrapper {
  width: 100%;
  max-width: 420px;
}

.login-card {
  background: white;
  border-radius: 24px;
  padding: 40px;
  box-shadow: 0 20px 60px rgba(255, 181, 186, 0.3);
}

.login-header {
  text-align: center;
  margin-bottom: 40px;
}

.logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 16px;
}

.logo-icon {
  font-size: 48px;
}

.logo-text {
  font-size: 32px;
  font-weight: bold;
  background: linear-gradient(135deg, #FFB5BA 0%, #E8D5E8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.login-title {
  font-size: 20px;
  color: #5D4E6D;
  margin-bottom: 8px;
  font-weight: 600;
}

.login-subtitle {
  font-size: 14px;
  color: #B0BEC5;
}

.login-form {
  margin-bottom: 20px;
}

.login-btn {
  width: 100%;
  background: linear-gradient(135deg, #FFB5BA 0%, #E8D5E8 100%);
  border: none;
  color: #5D4E6D;
  font-weight: 600;
  padding: 14px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(255, 181, 186, 0.4);
  transition: all 0.3s;
}

.login-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 181, 186, 0.5);
}

.login-footer {
  text-align: center;
}

.forgot-pwd {
  display: block;
  color: #FFB5BA;
  font-size: 14px;
  cursor: pointer;
  margin-bottom: 16px;
}

.forgot-pwd:hover {
  color: #E57373;
}

.copyright {
  font-size: 12px;
  color: #B0BEC5;
}

:deep(.el-form-item__label) {
  color: #7D6E8D;
  font-weight: 500;
}

:deep(.el-input__inner) {
  border-radius: 10px;
  border: 2px solid #E8E8E8;
  transition: all 0.3s;
}

:deep(.el-input__inner:focus) {
  border-color: #FFB5BA;
  box-shadow: 0 0 0 3px rgba(255, 181, 186, 0.2);
}

:deep(.el-checkbox__label) {
  color: #7D6E8D;
}
</style>