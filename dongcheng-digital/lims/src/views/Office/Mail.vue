<template>
  <div class="mail-container">
    <el-row :gutter="20">
      <el-col :span="5">
        <el-card class="mail-sidebar">
          <el-button type="primary" style="width: 100%; margin-bottom: 20px" @click="handleCompose">
            <el-icon><Edit /></el-icon> 写信
          </el-button>
          <el-menu :default-active="activeMenu" @select="handleMenuSelect">
            <el-menu-item index="inbox">
              <el-icon><Box /></el-icon>
              <span>收件箱</span>
              <el-badge :value="3" class="badge" />
            </el-menu-item>
            <el-menu-item index="sent">
              <el-icon><Promotion /></el-icon>
              <span>已发送</span>
            </el-menu-item>
            <el-menu-item index="drafts">
              <el-icon><Document /></el-icon>
              <span>草稿箱</span>
            </el-menu-item>
            <el-menu-item index="trash">
              <el-icon><Delete /></el-icon>
              <span>垃圾箱</span>
            </el-menu-item>
          </el-menu>
        </el-card>
      </el-col>
      <el-col :span="19">
        <el-card class="mail-content">
          <CommonTable
            :data="tableData"
            :loading="loading"
            :total="total"
            :page="queryParams.page"
            :limit="queryParams.limit"
            @query="loadData"
          >
            <template #toolbar>
              <el-button @click="handleReply">回复</el-button>
              <el-button @click="handleForward">转发</el-button>
              <el-button type="danger" @click="handleDelete">删除</el-button>
            </template>
            <template #columns>
              <el-table-column type="selection" width="55" />
              <el-table-column prop="subject" label="主题" width="350" />
              <el-table-column prop="sender" label="发件人" width="180" />
              <el-table-column prop="time" label="时间" width="160" />
              <el-table-column prop="attachment" label="附件" width="80">
                <template #default="{ row }">
                  <el-icon v-if="row.attachment"><Paperclip /></el-icon>
                </template>
              </el-table-column>
              <el-table-column prop="read" label="状态" width="80">
                <template #default="{ row }">
                  <el-tag v-if="!row.read" type="danger" size="small">未读</el-tag>
                  <span v-else>已读</span>
                </template>
              </el-table-column>
            </template>
          </CommonTable>
        </el-card>
      </el-col>
    </el-row>

    <el-dialog
      v-model="composeVisible"
      title="写邮件"
      width="70%"
      :close-on-click-modal="false"
    >
      <el-form :model="composeForm" label-width="80px">
        <el-form-item label="收件人">
          <el-input v-model="composeForm.to" />
        </el-form-item>
        <el-form-item label="主题">
          <el-input v-model="composeForm.subject" />
        </el-form-item>
        <el-form-item label="附件">
          <el-upload
            class="upload-demo"
            action="#"
            :auto-upload="false"
            :show-file-list="true"
          >
            <el-button type="primary">选择文件</el-button>
          </el-upload>
        </el-form-item>
        <el-form-item label="内容">
          <el-input v-model="composeForm.content" type="textarea" rows="10" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="handleSaveDraft">保存草稿</el-button>
        <el-button type="primary" @click="handleSend">发送</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import CommonTable from '@/components/CommonTable.vue'

const activeMenu = ref('inbox')
const loading = ref(false)
const total = ref(0)
const queryParams = reactive({
  page: 1,
  limit: 20
})

const tableData = ref([
  {
    id: 1,
    subject: '关于本周工作汇报的通知',
    sender: '张三',
    time: '2026-05-25 10:30',
    attachment: true,
    read: false
  },
  {
    id: 2,
    subject: '检测任务分配说明',
    sender: '李四',
    time: '2026-05-25 09:15',
    attachment: false,
    read: true
  },
  {
    id: 3,
    subject: '实验室设备维护提醒',
    sender: '王五',
    time: '2026-05-24 16:20',
    attachment: true,
    read: true
  }
])

const composeVisible = ref(false)
const composeForm = ref({
  to: '',
  subject: '',
  content: '',
  files: []
})

const loadData = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 500)
}

const handleMenuSelect = (index) => {
  activeMenu.value = index
  loadData()
}

const handleCompose = () => {
  composeForm.value = {
    to: '',
    subject: '',
    content: '',
    files: []
  }
  composeVisible.value = true
}

const handleReply = () => {
  composeForm.value.subject = `回复: ${tableData.value[0]?.subject || ''}`
  composeForm.value.to = tableData.value[0]?.sender || ''
  composeVisible.value = true
}

const handleForward = () => {
  composeForm.value.subject = `转发: ${tableData.value[0]?.subject || ''}`
  composeForm.value.content = tableData.value[0]?.content || ''
  composeVisible.value = true
}

const handleDelete = () => {
  ElMessage.success('删除成功')
  loadData()
}

const handleSaveDraft = () => {
  ElMessage.success('保存草稿成功')
  composeVisible.value = false
}

const handleSend = () => {
  ElMessage.success('发送成功')
  composeVisible.value = false
  loadData()
}
</script>

<style scoped>
.mail-container {
  padding: 20px;
}

.mail-sidebar {
  min-height: 600px;
}

.badge {
  margin-left: 10px;
}

.mail-content {
  min-height: 600px;
}
</style>
