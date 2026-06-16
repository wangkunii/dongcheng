<template>
  <div class="test-container">
    <CommonTable
      :data="tableData"
      :loading="loading"
      :total="total"
      :page="queryParams.page"
      :limit="queryParams.limit"
      @query="loadData"
    >
      <template #toolbar>
        <el-button type="primary" @click="handleStartTest">开始做样</el-button>
        <el-button type="success" @click="handleImportData">导入数据</el-button>
      </template>
      <template #columns>
        <el-table-column prop="taskNo" label="任务编号" width="150" />
        <el-table-column prop="sampleNo" label="样品编号" width="150" />
        <el-table-column prop="testItem" label="检测项目" width="180" />
        <el-table-column prop="tester" label="检测人员" width="120" />
        <el-table-column prop="startTime" label="开始时间" width="160" />
        <el-table-column prop="endTime" label="结束时间" width="160" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleRecord(row)">记录</el-button>
            <el-button link type="success" @click="handleSubmit(row)">提交</el-button>
          </template>
        </el-table-column>
      </template>
    </CommonTable>

    <el-dialog
      v-model="recordDialogVisible"
      title="原始记录"
      width="80%"
      :close-on-click-modal="false"
    >
      <el-form :model="recordForm" label-width="120px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="任务编号">
              <el-input v-model="recordForm.taskNo" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="检测日期">
              <el-date-picker v-model="recordForm.testDate" type="date" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-table :data="recordForm.items" border>
          <el-table-column prop="paramName" label="参数名称" />
          <el-table-column prop="unit" label="单位" width="100" />
          <el-table-column prop="method" label="检测方法" width="150" />
          <el-table-column prop="equipment" label="设备" width="150" />
          <el-table-column prop="result" label="检测结果" width="120">
            <template #default="{ row }">
              <el-input v-model="row.result" />
            </template>
          </el-table-column>
          <el-table-column prop="remark" label="备注" width="150">
            <template #default="{ row }">
              <el-input v-model="row.remark" />
            </template>
          </el-table-column>
        </el-table>
        <el-form-item label="检测结论" style="margin-top: 20px">
          <el-radio-group v-model="recordForm.conclusion">
            <el-radio label="合格">合格</el-radio>
            <el-radio label="不合格">不合格</el-radio>
            <el-radio label="待定">待定</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="备注说明">
          <el-input v-model="recordForm.remark" type="textarea" rows="3" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="recordDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveRecord">保存</el-button>
        <el-button type="success" @click="handleConfirmRecord">确认提交</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import CommonTable from '@/components/CommonTable.vue'

const loading = ref(false)
const total = ref(0)
const queryParams = reactive({
  page: 1,
  limit: 20
})

const tableData = ref([
  {
    taskNo: 'RW2026001',
    sampleNo: 'YP2026001',
    testItem: '角磨机安规测试',
    tester: '张三',
    startTime: '2026-05-25 09:00',
    endTime: '2026-05-25 12:00',
    status: '进行中'
  },
  {
    taskNo: 'RW2026002',
    sampleNo: 'YP2026002',
    testItem: '电钻EMC辐射骚扰测试',
    tester: '李四',
    startTime: '2026-05-25 14:00',
    endTime: '',
    status: '待开始'
  },
  {
    taskNo: 'RW2026003',
    sampleNo: 'YP2026003',
    testItem: '园林工具振动耐久性测试',
    tester: '王五',
    startTime: '2026-05-26 09:00',
    endTime: '',
    status: '待开始'
  }
])

const recordDialogVisible = ref(false)
const recordForm = ref({
  taskNo: '',
  testDate: new Date(),
  items: [
    { paramName: '输入功率', unit: 'W', method: 'GB 4343.1-2018', equipment: '安规测试仪-SB001', result: '', remark: '' },
    { paramName: '工作电流', unit: 'A', method: 'GB 4343.1-2018', equipment: '安规测试仪-SB001', result: '', remark: '' },
    { paramName: '温升', unit: 'K', method: 'GB 4343.1-2018', equipment: '温升测试系统-SB004', result: '', remark: '' },
    { paramName: '绝缘电阻', unit: 'MΩ', method: 'GB 4343.1-2018', equipment: '安规测试仪-SB001', result: '', remark: '' },
    { paramName: '耐压测试', unit: 'kV', method: 'GB 4343.1-2018', equipment: '安规测试仪-SB001', result: '', remark: '' }
  ],
  conclusion: '',
  remark: ''
})

const loadData = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 500)
}

const getStatusType = (status) => {
  const typeMap = {
    '待开始': 'info',
    '进行中': 'warning',
    '已完成': 'success',
    '已提交': 'primary'
  }
  return typeMap[status] || 'info'
}

const handleStartTest = () => {
  ElMessage.success('开始做样')
}

const handleImportData = () => {
  ElMessage.info('导入设备数据')
}

const handleRecord = (row) => {
  recordForm.value.taskNo = row.taskNo
  recordDialogVisible.value = true
}

const handleSubmit = (row) => {
  ElMessage.success(`任务 ${row.taskNo} 提交成功`)
  loadData()
}

const handleSaveRecord = () => {
  ElMessage.success('保存成功')
}

const handleConfirmRecord = () => {
  ElMessage.success('提交成功')
  recordDialogVisible.value = false
  loadData()
}
</script>

<style scoped>
.test-container {
  padding: 20px;
}
</style>
