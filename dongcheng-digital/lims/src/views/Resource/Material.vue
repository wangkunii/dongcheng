<template>
  <div class="material-container">
    <CommonTable
      :data="tableData"
      :loading="loading"
      :total="total"
      :page="queryParams.page"
      :limit="queryParams.limit"
      @query="loadData"
    >
      <template #toolbar>
        <el-button type="primary" @click="handleAdd">新增材料</el-button>
        <el-button type="success" @click="handleInStorage">入库</el-button>
        <el-button type="warning" @click="handleOutStorage">出库</el-button>
        <el-button @click="handleWarning">有效期预警</el-button>
      </template>
      <template #columns>
        <el-table-column prop="materialNo" label="材料编号" width="150" />
        <el-table-column prop="materialName" label="材料名称" width="180" />
        <el-table-column prop="specification" label="规格型号" width="150" />
        <el-table-column prop="stock" label="库存数量" width="120" />
        <el-table-column prop="unit" label="单位" width="80" />
        <el-table-column prop="validityDate" label="有效期" width="120" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleView(row)">查看</el-button>
            <el-button link type="warning" @click="handleEdit(row)">编辑</el-button>
            <el-button link type="success" @click="handleTrace(row)">溯源</el-button>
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
            <el-form-item label="材料编号">
              <el-input v-model="formData.materialNo" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="材料名称">
              <el-input v-model="formData.materialName" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="规格型号">
              <el-input v-model="formData.specification" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="单位">
              <el-input v-model="formData.unit" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="库存数量">
              <el-input-number v-model="formData.stock" :min="0" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="有效期">
              <el-date-picker v-model="formData.validityDate" type="date" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="供应商">
          <el-input v-model="formData.supplier" />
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
    materialNo: 'CL2026001',
    materialName: '浓硫酸',
    specification: '分析纯500ml',
    stock: 50,
    unit: '瓶',
    validityDate: '2026-06-15',
    status: '正常',
    supplier: '化学试剂公司A'
  },
  {
    materialNo: 'CL2026002',
    materialName: '无水乙醇',
    specification: '分析纯500ml',
    stock: 80,
    unit: '瓶',
    validityDate: '2026-08-20',
    status: '正常',
    supplier: '化学试剂公司B'
  }
])

const dialogVisible = ref(false)
const dialogTitle = ref('新增材料')
const formData = ref({
  materialNo: '',
  materialName: '',
  specification: '',
  stock: 0,
  unit: '',
  validityDate: '',
  supplier: '',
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
    '即将过期': 'warning',
    '已过期': 'danger',
    '库存不足': 'info'
  }
  return typeMap[status] || 'info'
}

const handleAdd = () => {
  dialogTitle.value = '新增材料'
  formData.value = {
    materialNo: '',
    materialName: '',
    specification: '',
    stock: 0,
    unit: '',
    validityDate: '',
    supplier: '',
    remark: ''
  }
  dialogVisible.value = true
}

const handleView = (row) => {
  dialogTitle.value = '查看材料'
  formData.value = { ...row }
  dialogVisible.value = true
}

const handleEdit = (row) => {
  dialogTitle.value = '编辑材料'
  formData.value = { ...row }
  dialogVisible.value = true
}

const handleSave = () => {
  ElMessage.success('保存成功')
  dialogVisible.value = false
  loadData()
}

const handleInStorage = () => {
  ElMessage.success('入库成功')
}

const handleOutStorage = () => {
  ElMessage.success('出库成功')
}

const handleWarning = () => {
  ElMessage.warning('有效期预警已设置')
}

const handleTrace = (row) => {
  ElMessage.info(`查看 ${row.materialName} 的溯源信息`)
}
</script>

<style scoped>
.material-container {
  padding: 20px;
}
</style>
