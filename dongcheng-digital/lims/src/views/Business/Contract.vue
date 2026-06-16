<template>
  <div class="contract-container">
    <CommonTable
      :data="tableData"
      :loading="loading"
      :total="total"
      :page="queryParams.page"
      :limit="queryParams.limit"
      @query="loadData"
    >
      <template #toolbar>
        <el-button type="primary" @click="handleAdd">新增合同</el-button>
        <el-button @click="handleBatchApprove">批量审批</el-button>
      </template>
      <template #columns>
        <el-table-column prop="contractNo" label="合同编号" width="150" />
        <el-table-column prop="customerName" label="客户名称" width="180" />
        <el-table-column prop="projectName" label="项目名称" width="200" />
        <el-table-column prop="amount" label="合同金额" width="120" />
        <el-table-column prop="signDate" label="签订日期" width="120" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleView(row)">查看</el-button>
            <el-button link type="success" @click="handleApprove(row)">审批</el-button>
            <el-button link type="warning" @click="handleEdit(row)">编辑</el-button>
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
            <el-form-item label="客户名称">
              <el-input v-model="formData.customerName" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="项目名称">
              <el-input v-model="formData.projectName" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="合同金额">
              <el-input-number v-model="formData.amount" :min="0" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="签订日期">
              <el-date-picker v-model="formData.signDate" type="date" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="检测项目">
          <el-input v-model="formData.items" type="textarea" rows="3" />
        </el-form-item>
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
    contractNo: 'HT2026001',
    customerName: '东成电动工具有限公司',
    projectName: '角磨机系列安规检测',
    amount: 85000,
    signDate: '2026-05-20',
    status: '待审批'
  },
  {
    contractNo: 'HT2026002',
    customerName: '博世电动工具(中国)有限公司',
    projectName: '电钻EMC检测',
    amount: 65000,
    signDate: '2026-05-18',
    status: '已审批'
  },
  {
    contractNo: 'HT2026003',
    customerName: '浙江亚特电器有限公司',
    projectName: '园林工具可靠性测试',
    amount: 45000,
    signDate: '2026-05-15',
    status: '已审批'
  },
  {
    contractNo: 'HT2026004',
    customerName: '美的集团股份有限公司',
    projectName: '家用电器安全检测',
    amount: 120000,
    signDate: '2026-05-22',
    status: '待审批'
  }
])

const dialogVisible = ref(false)
const dialogTitle = ref('新增合同')
const formData = ref({
  customerName: '',
  projectName: '',
  amount: 0,
  signDate: '',
  items: '',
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
    '待审批': 'warning',
    '已审批': 'success',
    '已驳回': 'danger'
  }
  return typeMap[status] || 'info'
}

const handleAdd = () => {
  dialogTitle.value = '新增合同'
  formData.value = {
    customerName: '',
    projectName: '',
    amount: 0,
    signDate: '',
    items: '',
    remark: ''
  }
  dialogVisible.value = true
}

const handleView = (row) => {
  dialogTitle.value = '查看合同'
  formData.value = { ...row }
  dialogVisible.value = true
}

const handleEdit = (row) => {
  dialogTitle.value = '编辑合同'
  formData.value = { ...row }
  dialogVisible.value = true
}

const handleApprove = (row) => {
  ElMessage.success(`合同 ${row.contractNo} 审批成功`)
  loadData()
}

const handleBatchApprove = () => {
  ElMessage.success('批量审批成功')
  loadData()
}

const handleSave = () => {
  ElMessage.success('保存成功')
  dialogVisible.value = false
  loadData()
}
</script>

<style scoped>
.contract-container {
  padding: 20px;
}
</style>
