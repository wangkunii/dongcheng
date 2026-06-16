<template>
  <div class="task-container">
    <CommonTable
      :data="tableData"
      :loading="loading"
      :total="total"
      :page="queryParams.page"
      :limit="queryParams.limit"
      @query="loadData"
    >
      <template #toolbar>
        <el-button type="primary" @click="handleAssign">分配任务</el-button>
        <el-button @click="handleAutoAssign">智能分配</el-button>
      </template>
      <template #columns>
        <el-table-column prop="taskNo" label="任务编号" width="150" />
        <el-table-column prop="sampleNo" label="样品编号" width="150" />
        <el-table-column prop="testItem" label="检测项目" width="180" />
        <el-table-column prop="assignee" label="检测人员" width="120" />
        <el-table-column prop="deadline" label="截止日期" width="120" />
        <el-table-column prop="priority" label="优先级" width="100">
          <template #default="{ row }">
            <el-tag :type="getPriorityType(row.priority)">{{ row.priority }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleView(row)">查看</el-button>
            <el-button link type="success" @click="handleAssign(row)">分配</el-button>
          </template>
        </el-table-column>
      </template>
    </CommonTable>

    <el-dialog
      v-model="assignDialogVisible"
      title="任务分配"
      width="50%"
      :close-on-click-modal="false"
    >
      <el-form :model="assignForm" label-width="100px">
        <el-form-item label="任务编号">
          <el-input v-model="assignForm.taskNo" disabled />
        </el-form-item>
        <el-form-item label="检测人员">
          <el-select v-model="assignForm.assignee" placeholder="请选择检测人员">
            <el-option label="张三" value="zhangsan" />
            <el-option label="李四" value="lisi" />
            <el-option label="王五" value="wangwu" />
          </el-select>
        </el-form-item>
        <el-form-item label="截止日期">
          <el-date-picker v-model="assignForm.deadline" type="date" />
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="assignForm.remark" type="textarea" rows="3" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="assignDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmAssign">确认分配</el-button>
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
    assignee: '张三',
    deadline: '2026-05-30',
    priority: '紧急',
    status: '待分配'
  },
  {
    taskNo: 'RW2026002',
    sampleNo: 'YP2026002',
    testItem: '电钻EMC辐射骚扰测试',
    assignee: '李四',
    deadline: '2026-06-01',
    priority: '一般',
    status: '已分配'
  },
  {
    taskNo: 'RW2026003',
    sampleNo: 'YP2026003',
    testItem: '园林工具振动耐久性测试',
    assignee: '王五',
    deadline: '2026-06-05',
    priority: '重要',
    status: '进行中'
  },
  {
    taskNo: 'RW2026004',
    sampleNo: 'YP2026004',
    testItem: '空压机温升测试',
    assignee: '赵六',
    deadline: '2026-06-08',
    priority: '一般',
    status: '待分配'
  }
])

const assignDialogVisible = ref(false)
const assignForm = ref({
  taskNo: '',
  assignee: '',
  deadline: '',
  remark: ''
})

const loadData = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 500)
}

const getPriorityType = (priority) => {
  const typeMap = {
    '紧急': 'danger',
    '重要': 'warning',
    '一般': 'info'
  }
  return typeMap[priority] || 'info'
}

const getStatusType = (status) => {
  const typeMap = {
    '待分配': 'warning',
    '已分配': 'primary',
    '进行中': 'info',
    '已完成': 'success'
  }
  return typeMap[status] || 'info'
}

const handleAssign = (row) => {
  if (row) {
    assignForm.value = { ...row, remark: '' }
  } else {
    assignForm.value = {
      taskNo: '',
      assignee: '',
      deadline: '',
      remark: ''
    }
  }
  assignDialogVisible.value = true
}

const handleAutoAssign = () => {
  ElMessage.success('智能分配完成')
  loadData()
}

const handleView = (row) => {
  ElMessage.info('查看任务详情')
}

const handleConfirmAssign = () => {
  ElMessage.success('任务分配成功')
  assignDialogVisible.value = false
  loadData()
}
</script>

<style scoped>
.task-container {
  padding: 20px;
}
</style>
