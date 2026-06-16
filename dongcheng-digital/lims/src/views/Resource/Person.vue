<template>
  <div class="person-container">
    <CommonTable
      :data="tableData"
      :loading="loading"
      :total="total"
      :page="queryParams.page"
      :limit="queryParams.limit"
      @query="loadData"
    >
      <template #toolbar>
        <el-button type="primary" @click="handleAdd">新增人员</el-button>
        <el-button @click="handleTrain">培训记录</el-button>
        <el-button type="success" @click="handleQualification">资质管理</el-button>
      </template>
      <template #columns>
        <el-table-column prop="empNo" label="工号" width="120" />
        <el-table-column prop="name" label="姓名" width="120" />
        <el-table-column prop="department" label="部门" width="150" />
        <el-table-column prop="position" label="岗位" width="120" />
        <el-table-column prop="qualification" label="资质" width="180" />
        <el-table-column prop="phone" label="联系电话" width="130" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleView(row)">查看</el-button>
            <el-button link type="warning" @click="handleEdit(row)">编辑</el-button>
            <el-button link type="success" @click="handlePermission(row)">权限</el-button>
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
      <el-form :model="formData" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="工号">
              <el-input v-model="formData.empNo" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="姓名">
              <el-input v-model="formData.name" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="部门">
              <el-select v-model="formData.department">
                <el-option label="检测部" value="检测部" />
                <el-option label="质量部" value="质量部" />
                <el-option label="业务部" value="业务部" />
                <el-option label="综合部" value="综合部" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="岗位">
              <el-input v-model="formData.position" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="联系电话">
              <el-input v-model="formData.phone" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="入职日期">
              <el-date-picker v-model="formData.joinDate" type="date" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="资质证书">
          <el-input v-model="formData.qualification" type="textarea" rows="3" />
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
    empNo: 'EMP001',
    name: '张三',
    department: '检测部',
    position: '检测员',
    qualification: '电工电子检验员中级证书、安规检测资质',
    phone: '13800138001',
    status: '在职'
  },
  {
    empNo: 'EMP002',
    name: '李四',
    department: '检测部',
    position: '检测员',
    qualification: 'EMC检测工程师、电动工具检测资质',
    phone: '13800138002',
    status: '在职'
  },
  {
    empNo: 'EMP003',
    name: '王五',
    department: '检测部',
    position: '高级工程师',
    qualification: '可靠性测试工程师、CNAS评审员',
    phone: '13800138003',
    status: '在职'
  },
  {
    empNo: 'EMP004',
    name: '赵六',
    department: '质量部',
    position: '质量工程师',
    qualification: 'ISO9001内审员、实验室认可资质',
    phone: '13800138004',
    status: '在职'
  }
])

const dialogVisible = ref(false)
const dialogTitle = ref('新增人员')
const formData = ref({
  empNo: '',
  name: '',
  department: '',
  position: '',
  phone: '',
  joinDate: '',
  qualification: '',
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
    '在职': 'success',
    '离职': 'info',
    '休假': 'warning'
  }
  return typeMap[status] || 'info'
}

const handleAdd = () => {
  dialogTitle.value = '新增人员'
  formData.value = {
    empNo: '',
    name: '',
    department: '',
    position: '',
    phone: '',
    joinDate: '',
    qualification: '',
    remark: ''
  }
  dialogVisible.value = true
}

const handleView = (row) => {
  dialogTitle.value = '查看人员'
  formData.value = { ...row }
  dialogVisible.value = true
}

const handleEdit = (row) => {
  dialogTitle.value = '编辑人员'
  formData.value = { ...row }
  dialogVisible.value = true
}

const handleSave = () => {
  ElMessage.success('保存成功')
  dialogVisible.value = false
  loadData()
}

const handleTrain = () => {
  ElMessage.info('培训记录')
}

const handleQualification = () => {
  ElMessage.info('资质管理')
}

const handlePermission = (row) => {
  ElMessage.info(`设置 ${row.name} 的权限`)
}
</script>

<style scoped>
.person-container {
  padding: 20px;
}
</style>
