<template>
  <div class="device-container">
    <CommonTable
      :data="tableData"
      :loading="loading"
      :total="total"
      :page="queryParams.page"
      :limit="queryParams.limit"
      @query="loadData"
    >
      <template #toolbar>
        <el-button type="primary" @click="handleAdd">新增设备</el-button>
        <el-button type="success" @click="handleCalibration">校准提醒</el-button>
        <el-button @click="handleMaintenance">维护记录</el-button>
        <el-button type="warning" @click="handleExportQR">导出二维码</el-button>
      </template>
      <template #columns>
        <el-table-column prop="deviceNo" label="设备编号" width="150" />
        <el-table-column prop="deviceName" label="设备名称" width="180" />
        <el-table-column prop="model" label="型号规格" width="150" />
        <el-table-column prop="location" label="存放位置" width="120" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="nextCalibration" label="下次校准日期" width="120" />
        <el-table-column prop="maintainer" label="负责人" width="100" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleView(row)">查看</el-button>
            <el-button link type="warning" @click="handleEdit(row)">编辑</el-button>
            <el-button link type="success" @click="handleMaintenance(row)">维护</el-button>
          </template>
        </el-table-column>
      </template>
    </CommonTable>

    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="60%"
      :close-on-click-modal="false"
    >
      <el-form :model="formData" label-width="120px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="设备编号">
              <el-input v-model="formData.deviceNo" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="设备名称">
              <el-input v-model="formData.deviceName" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="型号规格">
              <el-input v-model="formData.model" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="生产厂家">
              <el-input v-model="formData.manufacturer" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="购买日期">
              <el-date-picker v-model="formData.purchaseDate" type="date" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="存放位置">
              <el-input v-model="formData.location" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="负责人">
              <el-input v-model="formData.maintainer" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="下次校准">
              <el-date-picker v-model="formData.nextCalibration" type="date" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="备注">
          <el-input v-model="formData.remark" type="textarea" rows="3" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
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
    deviceNo: 'SB2026001',
    deviceName: '安规综合测试仪',
    model: 'Chroma 19032',
    location: '电气测试室',
    status: '正常',
    nextCalibration: '2026-06-15',
    maintainer: '张三'
  },
  {
    deviceNo: 'SB2026002',
    deviceName: 'EMC测试接收机',
    model: 'Rohde & Schwarz ESCI',
    location: 'EMC测试室',
    status: '正常',
    nextCalibration: '2026-06-20',
    maintainer: '李四'
  },
  {
    deviceNo: 'SB2026003',
    deviceName: '振动试验台',
    model: 'Lansmont 1200',
    location: '可靠性测试室',
    status: '正常',
    nextCalibration: '2026-07-10',
    maintainer: '王五'
  },
  {
    deviceNo: 'SB2026004',
    deviceName: '温升测试系统',
    model: 'FLUKE 434',
    location: '电气测试室',
    status: '正常',
    nextCalibration: '2026-06-25',
    maintainer: '赵六'
  }
])

const dialogVisible = ref(false)
const dialogTitle = ref('新增设备')
const formData = ref({
  deviceNo: '',
  deviceName: '',
  model: '',
  manufacturer: '',
  purchaseDate: '',
  location: '',
  maintainer: '',
  nextCalibration: '',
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
    '正常': 'success',
    '维修中': 'warning',
    '报废': 'info'
  }
  return typeMap[status] || 'info'
}

const handleAdd = () => {
  dialogTitle.value = '新增设备'
  formData.value = {
    deviceNo: '',
    deviceName: '',
    model: '',
    manufacturer: '',
    purchaseDate: '',
    location: '',
    maintainer: '',
    nextCalibration: '',
    remark: ''
  }
  dialogVisible.value = true
}

const handleView = (row) => {
  dialogTitle.value = '查看设备'
  formData.value = { ...row }
  dialogVisible.value = true
}

const handleEdit = (row) => {
  dialogTitle.value = '编辑设备'
  formData.value = { ...row }
  dialogVisible.value = true
}

const handleSave = () => {
  ElMessage.success('保存成功')
  dialogVisible.value = false
  loadData()
}

const handleCalibration = () => {
  ElMessage.success('校准提醒已设置')
}

const handleMaintenance = () => {
  ElMessage.info('维护记录')
}

const handleExportQR = () => {
  ElMessage.success('二维码导出成功')
}
</script>

<style scoped>
.device-container {
  padding: 20px;
}
</style>
