<template>
  <div class="notice-container">
    <CommonTable
      :data="tableData"
      :loading="loading"
      :total="total"
      :page="queryParams.page"
      :limit="queryParams.limit"
      @query="loadData"
    >
      <template #toolbar>
        <el-button type="primary" @click="handlePublish">发布公告</el-button>
        <el-button @click="handleTop">置顶</el-button>
        <el-button type="warning" @click="handleImportant">标记重要</el-button>
      </template>
      <template #columns>
        <el-table-column prop="noticeNo" label="公告编号" width="150" />
        <el-table-column prop="title" label="标题" width="300" />
        <el-table-column prop="type" label="类型" width="120">
          <template #default="{ row }">
            <el-tag :type="getTypeColor(row.type)">{{ row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="publisher" label="发布人" width="120" />
        <el-table-column prop="publishTime" label="发布时间" width="160" />
        <el-table-column prop="views" label="浏览次数" width="100" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleView(row)">查看</el-button>
            <el-button link type="warning" @click="handleEdit(row)">编辑</el-button>
            <el-button link type="danger" @click="handleDelete(row)">删除</el-button>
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
            <el-form-item label="公告编号">
              <el-input v-model="formData.noticeNo" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="类型">
              <el-select v-model="formData.type">
                <el-option label="系统通知" value="系统通知" />
                <el-option label="工作通知" value="工作通知" />
                <el-option label="活动通知" value="活动通知" />
                <el-option label="其他" value="其他" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="标题">
          <el-input v-model="formData.title" />
        </el-form-item>
        <el-form-item label="内容">
          <el-input v-model="formData.content" type="textarea" rows="8" />
        </el-form-item>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="发布人">
              <el-input v-model="formData.publisher" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="发布时间">
              <el-date-picker v-model="formData.publishTime" type="datetime" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
        <el-button type="success" @click="handlePublishConfirm">发布</el-button>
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
    noticeNo: 'GG2026001',
    title: '关于2026年度设备校准的通知',
    type: '工作通知',
    publisher: '管理员',
    publishTime: '2026-05-25 09:00',
    views: 156,
    status: '已发布'
  },
  {
    noticeNo: 'GG2026002',
    title: '实验室安全培训通知',
    type: '活动通知',
    publisher: '质量部',
    publishTime: '2026-05-24 14:30',
    views: 89,
    status: '已发布'
  }
])

const dialogVisible = ref(false)
const dialogTitle = ref('发布公告')
const formData = ref({
  noticeNo: '',
  title: '',
  type: '工作通知',
  content: '',
  publisher: '',
  publishTime: new Date()
})

const loadData = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 500)
}

const getTypeColor = (type) => {
  const colorMap = {
    '系统通知': 'info',
    '工作通知': 'primary',
    '活动通知': 'success',
    '其他': 'warning'
  }
  return colorMap[type] || 'info'
}

const getStatusType = (status) => {
  return status === '已发布' ? 'success' : 'info'
}

const handlePublish = () => {
  dialogTitle.value = '发布公告'
  formData.value = {
    noticeNo: '',
    title: '',
    type: '工作通知',
    content: '',
    publisher: '管理员',
    publishTime: new Date()
  }
  dialogVisible.value = true
}

const handleView = (row) => {
  dialogTitle.value = '查看公告'
  formData.value = { ...row }
  dialogVisible.value = true
}

const handleEdit = (row) => {
  dialogTitle.value = '编辑公告'
  formData.value = { ...row }
  dialogVisible.value = true
}

const handleSave = () => {
  ElMessage.success('保存成功')
}

const handlePublishConfirm = () => {
  ElMessage.success('发布成功')
  dialogVisible.value = false
  loadData()
}

const handleTop = () => {
  ElMessage.success('置顶成功')
}

const handleImportant = () => {
  ElMessage.success('标记成功')
}

const handleDelete = async (row) => {
  await ElMessageBox.confirm(`确认删除公告 ${row.noticeNo}?`, '提示', { type: 'warning' })
  ElMessage.success('删除成功')
  loadData()
}
</script>

<style scoped>
.notice-container {
  padding: 20px;
}
</style>
