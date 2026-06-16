<template>
  <div class="report-container">
    <Report
      title="报告编制"
      @export="handleExport"
      @preview="handlePreview"
      @print="handlePrint"
      @download="handleDownload"
    >
      <template #toolbar>
        <el-button type="primary" @click="handleCreate">新建报告</el-button>
        <el-button type="success" @click="handleAutoGenerate">自动生成</el-button>
        <el-button @click="handleBatchSign">批量签发</el-button>
      </template>
      <CommonTable
        :data="tableData"
        :loading="loading"
        :total="total"
        :page="queryParams.page"
        :limit="queryParams.limit"
        @query="loadData"
      >
        <template #columns>
          <el-table-column type="selection" width="55" />
          <el-table-column prop="reportNo" label="报告编号" width="150" />
          <el-table-column prop="sampleNo" label="样品编号" width="150" />
          <el-table-column prop="customerName" label="客户名称" width="180" />
          <el-table-column prop="testItem" label="检测项目" width="180" />
          <el-table-column prop="createTime" label="编制时间" width="160" />
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="250" fixed="right">
            <template #default="{ row }">
              <el-button link type="primary" @click="handleEdit(row)">编辑</el-button>
              <el-button link type="success" @click="handlePreview(row)">预览</el-button>
              <el-button link type="warning" @click="handleSign(row)">签发</el-button>
              <el-button link type="info" @click="handlePrint(row)">打印</el-button>
            </template>
          </el-table-column>
        </template>
      </CommonTable>
    </Report>

    <div class="report-preview">
      <h2>检测报告</h2>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="报告编号">BG2026001</el-descriptions-item>
        <el-descriptions-item label="样品编号">YP2026001</el-descriptions-item>
        <el-descriptions-item label="客户名称">某某科技有限公司</el-descriptions-item>
        <el-descriptions-item label="检测项目">化学成分检测</el-descriptions-item>
        <el-descriptions-item label="检测日期">2026-05-25</el-descriptions-item>
        <el-descriptions-item label="报告日期">2026-05-26</el-descriptions-item>
      </el-descriptions>
      <el-divider />
      <h3>检测结果</h3>
      <el-table :data="previewData.items" border>
        <el-table-column prop="paramName" label="参数名称" />
        <el-table-column prop="result" label="检测结果" />
        <el-table-column prop="unit" label="单位" />
        <el-table-column prop="standard" label="标准值" />
        <el-table-column prop="conclusion" label="结论" />
      </el-table>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import Report from '@/components/Report.vue'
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
    customerName: '某某科技有限公司',
    testItem: '化学成分检测',
    createTime: '2026-05-25 16:00',
    status: '待签发'
  },
  {
    reportNo: 'BG2026002',
    sampleNo: 'YP2026002',
    customerName: '某某化工厂',
    testItem: '物理性能测试',
    createTime: '2026-05-25 17:00',
    status: '已签发'
  }
])

const previewData = ref({
  items: [
    { paramName: '温度', result: '25.5', unit: '℃', standard: '20-30', conclusion: '合格' },
    { paramName: '湿度', result: '55', unit: '%', standard: '40-60', conclusion: '合格' }
  ]
})

const loadData = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 500)
}

const getStatusType = (status) => {
  const typeMap = {
    '待编制': 'info',
    '待签发': 'warning',
    '已签发': 'success',
    '已发放': 'primary'
  }
  return typeMap[status] || 'info'
}

const handleCreate = () => {
  ElMessage.success('创建新报告')
}

const handleAutoGenerate = () => {
  ElMessage.success('自动生成成功')
}

const handleBatchSign = () => {
  ElMessage.success('批量签发成功')
}

const handleEdit = (row) => {
  ElMessage.info(`编辑报告 ${row.reportNo}`)
}

const handlePreview = (row) => {
  ElMessage.info(`预览报告 ${row.reportNo}`)
}

const handleSign = (row) => {
  ElMessage.success(`报告 ${row.reportNo} 签发成功`)
  loadData()
}

const handlePrint = (row) => {
  ElMessage.success(`打印报告 ${row.reportNo}`)
}

const handleExport = () => {
  ElMessage.success('导出成功')
}

const handleDownload = () => {
  ElMessage.success('下载成功')
}
</script>

<style scoped>
.report-container {
  padding: 20px;
}

.report-preview {
  padding: 20px;
}

.report-preview h2 {
  text-align: center;
  margin-bottom: 30px;
}

.report-preview h3 {
  margin: 20px 0;
}
</style>
