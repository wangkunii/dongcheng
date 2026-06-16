<template>
  <div class="report-container">
    <div class="report-toolbar">
      <el-button type="primary" @click="handleExport">导出报告</el-button>
      <el-button type="success" @click="handlePreview">预览</el-button>
      <el-button @click="handlePrint">打印</el-button>
      <el-button type="warning" @click="handleDownload">下载</el-button>
    </div>
    <div ref="reportRef" class="report-content">
      <slot></slot>
    </div>
    <el-dialog
      v-model="previewVisible"
      title="报告预览"
      width="80%"
      :close-on-click-modal="false"
    >
      <div class="preview-content">
        <slot name="preview"></slot>
      </div>
      <template #footer>
        <el-button @click="previewVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const props = defineProps({
  title: {
    type: String,
    default: '报告'
  }
})

const emit = defineEmits(['export', 'preview', 'print', 'download'])

const reportRef = ref(null)
const previewVisible = ref(false)

const handleExport = () => {
  emit('export', reportRef.value)
  ElMessage.success('导出成功')
}

const handlePreview = () => {
  previewVisible.value = true
  emit('preview')
}

const handlePrint = () => {
  const printContent = reportRef.value.innerHTML
  const originalContent = document.body.innerHTML
  
  document.body.innerHTML = printContent
  window.print()
  document.body.innerHTML = originalContent
  
  emit('print')
  ElMessage.success('打印完成')
}

const handleDownload = () => {
  emit('download', reportRef.value)
  ElMessage.success('下载成功')
}
</script>

<style scoped>
.report-container {
  background-color: #fff;
  border-radius: 4px;
  padding: 20px;
}

.report-toolbar {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #eee;
}

.report-content {
  min-height: 400px;
}

.preview-content {
  min-height: 600px;
  padding: 20px;
}
</style>
