<template>
  <div class="smart-workflow">
    <div class="workflow-header">
      <h3>{{ title }}</h3>
      <div class="workflow-progress">
        <span>进度: {{ completedSteps }}/{{ totalSteps }}</span>
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: progressPercent + '%' }"></div>
        </div>
      </div>
    </div>

    <div class="workflow-timeline">
      <div 
        v-for="(step, index) in steps" 
        :key="index" 
        class="timeline-item"
        :class="{ 
          completed: step.status === 'completed',
          current: step.status === 'current',
          pending: step.status === 'pending'
        }"
        @click="handleStepClick(step)"
      >
        <div class="step-indicator">
          <div class="step-circle">
            <span v-if="step.status === 'completed'">✓</span>
            <span v-else-if="step.status === 'current'">{{ index + 1 }}</span>
            <span v-else>{{ index + 1 }}</span>
          </div>
          <div class="step-line" v-if="index < steps.length - 1"></div>
        </div>
        
        <div class="step-content">
          <div class="step-header">
            <h4>{{ step.title }}</h4>
            <el-tag :type="getTagType(step.status)" size="small">{{ getStatusText(step.status) }}</el-tag>
          </div>
          <p class="step-desc">{{ step.description }}</p>
          <div class="step-meta" v-if="step.assignee">
            <span class="meta-item">👤 {{ step.assignee }}</span>
            <span v-if="step.dueDate" class="meta-item">📅 {{ step.dueDate }}</span>
          </div>
          <div class="step-actions" v-if="step.status === 'current' && step.actions">
            <el-button 
              v-for="action in step.actions" 
              :key="action.name"
              :type="action.type"
              size="small"
              @click.stop="executeAction(action)"
            >
              {{ action.name }}
            </el-button>
          </div>
        </div>

        <div class="step-hint" v-if="step.status === 'current'">
          <span class="hint-badge">当前步骤</span>
        </div>
      </div>
    </div>

    <!-- 智能提示 -->
    <div class="workflow-tips" v-if="currentStep">
      <div class="tips-card">
        <div class="tips-icon">💡</div>
        <div class="tips-content">
          <div class="tips-title">智能提示</div>
          <div class="tips-text">{{ getCurrentTip() }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: {
    type: String,
    default: '委托流程'
  },
  steps: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['step-click', 'action'])

const totalSteps = computed(() => props.steps.length)

const completedSteps = computed(() => 
  props.steps.filter(s => s.status === 'completed').length
)

const progressPercent = computed(() => 
  Math.round((completedSteps.value / totalSteps.value) * 100)
)

const currentStep = computed(() => 
  props.steps.find(s => s.status === 'current')
)

const getTagType = (status) => {
  const types = {
    completed: 'success',
    current: 'danger',
    pending: 'info'
  }
  return types[status] || 'info'
}

const getStatusText = (status) => {
  const texts = {
    completed: '已完成',
    current: '处理中',
    pending: '待处理'
  }
  return texts[status] || '未知'
}

const getCurrentTip = () => {
  if (!currentStep.value) return ''
  const tips = {
    'contract': '请仔细审核合同内容，确认检测项目和费用无误后再提交审批',
    'sample': '请确保样品信息完整，包括样品名称、数量、检测要求等',
    'task': '请根据检测项目和工程师资质合理分配任务',
    'test': '请按照标准操作规程进行检测，确保数据准确性',
    'audit': '请认真审核检测结果，如有异常请及时退回重测',
    'report': '请确保报告格式规范，数据准确无误后再签发'
  }
  return tips[currentStep.value.key] || '请按流程完成当前步骤'
}

const handleStepClick = (step) => {
  emit('step-click', step)
}

const executeAction = (action) => {
  emit('action', action)
}
</script>

<style scoped>
.smart-workflow {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(255, 181, 186, 0.1);
}

.workflow-header {
  margin-bottom: 24px;
}

.workflow-header h3 {
  font-size: 20px;
  font-weight: 600;
  color: #5D4E6D;
  margin-bottom: 12px;
}

.workflow-progress {
  display: flex;
  align-items: center;
  gap: 15px;
}

.workflow-progress span {
  font-size: 13px;
  color: #7D6E8D;
  font-weight: 500;
}

.progress-bar {
  flex: 1;
  height: 8px;
  background: #F0F0F0;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(135deg, #FFB5BA 0%, #E8D5E8 100%);
  border-radius: 4px;
  transition: width 0.5s ease;
}

.workflow-timeline {
  position: relative;
}

.timeline-item {
  display: flex;
  align-items: flex-start;
  padding: 16px;
  border-radius: 12px;
  margin-bottom: 8px;
  transition: all 0.3s;
  cursor: pointer;
}

.timeline-item:hover {
  background: #FFF5F5;
}

.timeline-item.completed {
  background: #F0FFF4;
  border-left: 3px solid #C8E6C9;
}

.timeline-item.current {
  background: linear-gradient(135deg, #FFF0F0 0%, #FFE4E6 100%);
  border-left: 3px solid #FFB5BA;
  box-shadow: 0 4px 15px rgba(255, 181, 186, 0.2);
}

.timeline-item.pending {
  background: #FAFAFA;
}

.step-indicator {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 40px;
  margin-right: 16px;
}

.step-circle {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s;
}

.timeline-item.completed .step-circle {
  background: #C8E6C9;
  color: #388E3C;
}

.timeline-item.current .step-circle {
  background: linear-gradient(135deg, #FFB5BA 0%, #FF8A80 100%);
  color: white;
  box-shadow: 0 0 0 4px rgba(255, 181, 186, 0.2);
}

.timeline-item.pending .step-circle {
  background: #E8E8E8;
  color: #999;
}

.step-line {
  width: 3px;
  flex: 1;
  min-height: 60px;
  margin-top: 8px;
}

.timeline-item.completed .step-line {
  background: #C8E6C9;
}

.timeline-item.current .step-line {
  background: #FFB5BA;
}

.timeline-item.pending .step-line {
  background: #E8E8E8;
}

.step-content {
  flex: 1;
}

.step-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.step-header h4 {
  font-size: 15px;
  font-weight: 600;
  color: #5D4E6D;
}

.step-desc {
  font-size: 13px;
  color: #7D6E8D;
  line-height: 1.5;
  margin-bottom: 8px;
}

.step-meta {
  display: flex;
  gap: 15px;
}

.meta-item {
  font-size: 12px;
  color: #999;
}

.step-actions {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}

.step-hint {
  margin-left: 12px;
}

.hint-badge {
  background: linear-gradient(135deg, #FFB5BA 0%, #FF8A80 100%);
  color: white;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 500;
}

.workflow-tips {
  margin-top: 20px;
}

.tips-card {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  background: linear-gradient(135deg, #FFF8E1 0%, #FFECB3 100%);
  padding: 16px;
  border-radius: 12px;
}

.tips-icon {
  font-size: 28px;
}

.tips-content {
  flex: 1;
}

.tips-title {
  font-size: 14px;
  font-weight: 600;
  color: #5D4E6D;
  margin-bottom: 4px;
}

.tips-text {
  font-size: 13px;
  color: #7D6E8D;
  line-height: 1.5;
}
</style>