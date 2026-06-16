<template>
  <div class="workflow-container">
    <div class="workflow-header">
      <h3>{{ title }}</h3>
      <el-steps :active="currentStep" align-center>
        <el-step
          v-for="(step, index) in steps"
          :key="index"
          :title="step.title"
          :description="step.description"
        />
      </el-steps>
    </div>
    <div class="workflow-content">
      <slot></slot>
    </div>
    <div class="workflow-footer">
      <el-button v-if="showPrev" @click="handlePrev">上一步</el-button>
      <el-button v-if="showNext" type="primary" @click="handleNext">下一步</el-button>
      <el-button v-if="showSubmit" type="success" @click="handleSubmit">提交</el-button>
      <el-button v-if="showCancel" @click="handleCancel">取消</el-button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  title: {
    type: String,
    default: '工作流程'
  },
  steps: {
    type: Array,
    default: () => []
  },
  currentStep: {
    type: Number,
    default: 0
  },
  showPrev: {
    type: Boolean,
    default: true
  },
  showNext: {
    type: Boolean,
    default: true
  },
  showSubmit: {
    type: Boolean,
    default: false
  },
  showCancel: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['prev', 'next', 'submit', 'cancel'])

const handlePrev = () => {
  emit('prev')
}

const handleNext = () => {
  emit('next')
}

const handleSubmit = () => {
  emit('submit')
}

const handleCancel = () => {
  emit('cancel')
}
</script>

<style scoped>
.workflow-container {
  background-color: #fff;
  border-radius: 4px;
  padding: 20px;
}

.workflow-header {
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #eee;
}

.workflow-header h3 {
  margin: 0 0 20px 0;
  font-size: 18px;
}

.workflow-content {
  margin: 20px 0;
}

.workflow-footer {
  display: flex;
  justify-content: center;
  gap: 10px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}
</style>
