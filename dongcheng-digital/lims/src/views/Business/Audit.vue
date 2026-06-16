<template>
  <div class="audit-container">
    <CommonTable
      :data="tableData"
      :loading="loading"
      :total="total"
      :page="queryParams.page"
      :limit="queryParams.limit"
      @query="loadData"
    >
      <template #toolbar>
        <el-button type="primary" @click="handleBatchAudit">批量审核</el-button>
        <el-button @click="handleExport">导出记录</el-button>
      </template>
      <template #columns>
        <el-table-column type="selection" width="55" />
        <el-table-column prop="reportNo" label="报告编号" width="150" />
        <el-table-column prop="sampleNo" label="样品编号" width="150" />
        <el-table-column prop="testItem" label="检测项目" width="180" />
        <el-table-column prop="submitter" label="提交人" width="120" />
        <el-table-column prop="submitTime" label="提交时间" width="160" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleView(row)">查看</el-button>
            <el-button link type="success" @click="handleAudit(row, 'pass')">通过</el-button>
            <el-button link type="danger" @click="handleAudit(row, 'reject')">驳回</el-button>
          </template>
        </el-table-column>
      </template>
    </CommonTable>

    <el-dialog
      v-model="viewDialogVisible"
      title="审核详情"
      width="80%"
      :close-on-click-modal="false"
    >
      <el-descriptions :column="2" border>
        <el-descriptions-item label="报告编号">{{ viewData.reportNo }}</el-descriptions-item>
        <el-descriptions-item label="样品编号">{{ viewData.sampleNo }}</el-descriptions-item>
        <el-descriptions-item label="检测项目">{{ viewData.testItem }}</el-descriptions-item>
        <el-descriptions-item label="提交人">{{ viewData.submitter }}</el-descriptions-item>
        <el-descriptions-item label="提交时间">{{ viewData.submitTime }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="getStatusType(viewData.status)">{{ viewData.status }}</el-tag>
        </el-descriptions-item>
      </el-descriptions>
      <el-divider />
      <h4>检测结果</h4>
      <el-table :data="viewData.items" border style="margin-top: 15px">
        <el-table-column prop="paramName" label="参数名称" />
        <el-table-column prop="result" label="检测结果" />
        <el-table-column prop="unit" label="单位" />
        <el-table-column prop="standard" label="标准值" />
        <el-table-column prop="conclusion" label="结论">
          <template #default="{ row }">
            <el-tag :type="row.conclusion === '合格' ? 'success' : 'danger'">{{ row.conclusion }}</el-tag>
          </template>
        </el-table-column>
      </el-table>
      <el-form label-width="100px" style="margin-top: 20px">
        <el-form-item label="审核意见">
          <el-input v-model="auditForm.opinion" type="textarea" rows="3" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="viewDialogVisible = false">关闭</el-button>
        <el-button type="danger" @click="handleReject">驳回</el-button>
        <el-button type="success" @click="handlePass">通过</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import CommonTable from '@/components/CommonTable.vue'

const loading = ref(false)
const total = ref(0)
const queryParams = reactive({
  page: 1,
  limit: 20
})

const tableData = ref([
  {
    reportNo: 'BG2026001',
    sampleNo: 'YP2026001',
    testItem: '化学成分检测',
    submitter: '张三',
    submitTime: '2026-05-25 14:30',
    status: '待审核'
  },
  {
    reportNo: 'BG2026002',
    sampleNo: 'YP2026002',
    testItem: '物理性能测试',
    submitter: '李四',
    submitTime: '2026-05-25 15:00',
    status: '待审核'
  }
])

const viewDialogVisible = ref(false)
const viewData = ref({
  reportNo: '',
  sampleNo: '',
  testItem: '',
  submitter: '',
  submitTime: '',
  status: '',
  items: [
    { paramName: '温度', result: '25.5', unit: '℃', standard: '20-30', conclusion: '合格' },
    { paramName: '湿度', result: '55', unit: '%', standard: '40-60', conclusion: '合格' }
  ]
})

const auditForm = ref({
  opinion: ''
})

const loadData = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 500)
}

const getStatusType = (status) => {
  const typeMap = {
    '待审核': 'warning',
    '已通过': 'success',
    '已驳回': 'danger'
  }
  return typeMap[status] || 'info'
}

const handleView = (row) => {
  viewData.value = { ...row }
  viewDialogVisible.value = true
}

const handleBatchAudit = () => {
  ElMessage.success('批量审核成功')
  loadData()
}

const handleExport = () => {
  ElMessage.success('导出成功')
}

const handleAudit = async (row, action) => {
  if (action === 'pass') {
    await ElMessageBox.confirm('确认通过该审核?', '提示', { type: 'success' })
    ElMessage.success('审核通过')
  } else {
    await ElMessageBox.confirm('确认驳回该审核?', '提示', { type: 'warning' })
    ElMessage.warning('已驳回')
  }
  loadData()
}

const handlePass = async () => {
  await ElMessageBox.confirm('确认通过该审核?', '提示', { type: 'success' })
  ElMessage.success('审核通过')
  viewDialogVisible.value = false
  loadData()
}

const handleReject = async () => {
  await ElMessageBox.confirm('确认驳回该审核?', '提示', { type: 'warning' })
  ElMessage.warning('已驳回')
  viewDialogVisible.value = false
  loadData()
}
</script>

<style scoped>
.audit-container {
  padding: 20px;
}
</style>
