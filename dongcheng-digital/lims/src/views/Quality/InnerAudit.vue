<template>
  <div class="inner-audit-container">
    <CommonTable
      :data="tableData"
      :loading="loading"
      :total="total"
      :page="queryParams.page"
      :limit="queryParams.limit"
      @query="loadData"
    >
      <template #toolbar>
        <el-button type="primary" @click="handleCreate">创建内审计划</el-button>
        <el-button type="success" @click="handleStart">开始内审</el-button>
        <el-button @click="handleExport">导出报告</el-button>
      </template>
      <template #columns>
        <el-table-column prop="planNo" label="计划编号" width="150" />
        <el-table-column prop="planName" label="计划名称" width="200" />
        <el-table-column prop="auditScope" label="审核范围" width="180" />
        <el-table-column prop="auditDate" label="审核日期" width="120" />
        <el-table-column prop="auditor" label="审核员" width="120" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleView(row)">查看</el-button>
            <el-button link type="warning" @click="handleEdit(row)">编辑</el-button>
            <el-button link type="success" @click="handleRecord(row)">记录</el-button>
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
            <el-form-item label="计划编号">
              <el-input v-model="formData.planNo" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="计划名称">
              <el-input v-model="formData.planName" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="审核范围">
          <el-input v-model="formData.auditScope" type="textarea" rows="3" />
        </el-form-item>
        <el-form-item label="审核依据">
          <el-checkbox-group v-model="formData.standards">
            <el-checkbox label="ISO17025">ISO17025</el-checkbox>
            <el-checkbox label="质量手册">质量手册</el-checkbox>
            <el-checkbox label="程序文件">程序文件</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="审核日期">
              <el-date-picker v-model="formData.auditDate" type="date" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="审核员">
              <el-select v-model="formData.auditor" multiple>
                <el-option label="张三" value="zhangsan" />
                <el-option label="李四" value="lisi" />
                <el-option label="王五" value="wangwu" />
              </el-select>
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
    planNo: 'NS2026001',
    planName: '2026年度第一次内审',
    auditScope: '检测部、质量部、业务部',
    auditDate: '2026-06-20',
    auditor: '张三、李四',
    status: '待审核'
  },
  {
    planNo: 'NS2026002',
    planName: '2026年度第二次内审',
    auditScope: '全部部门',
    auditDate: '2026-12-15',
    auditor: '张三、王五',
    status: '计划中'
  }
])

const dialogVisible = ref(false)
const dialogTitle = ref('创建内审计划')
const formData = ref({
  planNo: '',
  planName: '',
  auditScope: '',
  standards: [],
  auditDate: '',
  auditor: [],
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
    '待审核': 'warning',
    '进行中': 'info',
    '已完成': 'success'
  }
  return typeMap[status] || 'info'
}

const handleCreate = () => {
  dialogTitle.value = '创建内审计划'
  formData.value = {
    planNo: '',
    planName: '',
    auditScope: '',
    standards: [],
    auditDate: '',
    auditor: [],
    remark: ''
  }
  dialogVisible.value = true
}

const handleView = (row) => {
  dialogTitle.value = '查看内审计划'
  formData.value = { ...row }
  dialogVisible.value = true
}

const handleEdit = (row) => {
  dialogTitle.value = '编辑内审计划'
  formData.value = { ...row }
  dialogVisible.value = true
}

const handleSave = () => {
  ElMessage.success('保存成功')
  dialogVisible.value = false
  loadData()
}

const handleStart = () => {
  ElMessage.success('开始内审')
}

const handleRecord = (row) => {
  ElMessage.info(`填写内审记录 ${row.planNo}`)
}

const handleExport = () => {
  ElMessage.success('导出报告成功')
}
</script>

<style scoped>
.inner-audit-container {
  padding: 20px;
}
</style>
