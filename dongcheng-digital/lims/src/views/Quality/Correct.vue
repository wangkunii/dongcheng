<template>
  <div class="correct-container">
    <CommonTable
      :data="tableData"
      :loading="loading"
      :total="total"
      :page="queryParams.page"
      :limit="queryParams.limit"
      @query="loadData"
    >
      <template #toolbar>
        <el-button type="primary" @click="handleCreate">创建纠正预防</el-button>
        <el-button @click="handleAnalyze">原因分析</el-button>
        <el-button type="success" @click="handleApproval">审批流程</el-button>
      </template>
      <template #columns>
        <el-table-column prop="carNo" label="编号" width="150" />
        <el-table-column prop="title" label="标题" width="250" />
        <el-table-column prop="type" label="类型" width="120">
          <template #default="{ row }">
            <el-tag :type="getTypeColor(row.type)">{{ row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="source" label="来源" width="150" />
        <el-table-column prop="createTime" label="创建时间" width="160" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleView(row)">查看</el-button>
            <el-button link type="warning" @click="handleEdit(row)">编辑</el-button>
            <el-button link type="success" @click="handleVerify(row)">验证</el-button>
          </template>
        </el-table-column>
      </template>
    </CommonTable>

    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="70%"
      :close-on-click-modal="false"
    >
      <el-form :model="formData" label-width="120px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="编号">
              <el-input v-model="formData.carNo" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="类型">
              <el-select v-model="formData.type">
                <el-option label="纠正措施" value="纠正措施" />
                <el-option label="预防措施" value="预防措施" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="标题">
          <el-input v-model="formData.title" />
        </el-form-item>
        <el-form-item label="问题描述">
          <el-input v-model="formData.description" type="textarea" rows="4" />
        </el-form-item>
        <el-form-item label="根本原因">
          <el-input v-model="formData.rootCause" type="textarea" rows="3" />
        </el-form-item>
        <el-form-item label="纠正/预防措施">
          <el-input v-model="formData.measures" type="textarea" rows="4" />
        </el-form-item>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="负责人">
              <el-input v-model="formData.responsible" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="完成期限">
              <el-date-picker v-model="formData.deadline" type="date" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="验证结果">
          <el-input v-model="formData.verifyResult" type="textarea" rows="3" />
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
    carNo: 'CAR2026001',
    title: '样品管理流程不规范',
    type: '纠正措施',
    source: '内审发现',
    createTime: '2026-05-25 10:30',
    status: '待验证'
  },
  {
    carNo: 'CAR2026002',
    title: '设备校准记录不完整',
    type: '预防措施',
    source: '风险评估',
    createTime: '2026-05-24 14:20',
    status: '进行中'
  }
])

const dialogVisible = ref(false)
const dialogTitle = ref('创建纠正预防')
const formData = ref({
  carNo: '',
  title: '',
  type: '纠正措施',
  source: '',
  description: '',
  rootCause: '',
  measures: '',
  responsible: '',
  deadline: '',
  verifyResult: ''
})

const loadData = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 500)
}

const getTypeColor = (type) => {
  return type === '纠正措施' ? 'warning' : 'success'
}

const getStatusType = (status) => {
  const typeMap = {
    '待处理': 'info',
    '进行中': 'warning',
    '待验证': 'primary',
    '已完成': 'success'
  }
  return typeMap[status] || 'info'
}

const handleCreate = () => {
  dialogTitle.value = '创建纠正预防'
  formData.value = {
    carNo: '',
    title: '',
    type: '纠正措施',
    source: '',
    description: '',
    rootCause: '',
    measures: '',
    responsible: '',
    deadline: '',
    verifyResult: ''
  }
  dialogVisible.value = true
}

const handleView = (row) => {
  dialogTitle.value = '查看纠正预防'
  formData.value = { ...row }
  dialogVisible.value = true
}

const handleEdit = (row) => {
  dialogTitle.value = '编辑纠正预防'
  formData.value = { ...row }
  dialogVisible.value = true
}

const handleSave = () => {
  ElMessage.success('保存成功')
  dialogVisible.value = false
  loadData()
}

const handleAnalyze = () => {
  ElMessage.info('进行原因分析')
}

const handleApproval = () => {
  ElMessage.success('审批流程已启动')
}

const handleVerify = (row) => {
  ElMessage.success(`验证 ${row.carNo}`)
}
</script>

<style scoped>
.correct-container {
  padding: 20px;
}
</style>
