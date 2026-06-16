<template>
  <div class="sample-container">
    <WorkFlow
      title="样品登记流程"
      :steps="steps"
      :current-step="currentStep"
      @prev="handlePrev"
      @next="handleNext"
      @submit="handleSubmit"
    >
      <el-form :model="formData" label-width="120px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="合同编号">
              <el-input v-model="formData.contractNo" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="客户名称">
              <el-input v-model="formData.customerName" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="样品名称">
              <el-input v-model="formData.sampleName" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="样品编号">
              <el-input v-model="formData.sampleNo" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="样品类型">
              <el-select v-model="formData.sampleType">
                <el-option label="固体样品" value="solid" />
                <el-option label="液体样品" value="liquid" />
                <el-option label="气体样品" value="gas" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="数量">
              <el-input-number v-model="formData.quantity" :min="1" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="检测项目">
          <el-checkbox-group v-model="formData.testItems">
            <el-checkbox label="化学成分">化学成分</el-checkbox>
            <el-checkbox label="物理性能">物理性能</el-checkbox>
            <el-checkbox label="环境检测">环境检测</el-checkbox>
            <el-checkbox label="微生物检测">微生物检测</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="样品描述">
          <el-input v-model="formData.description" type="textarea" rows="4" />
        </el-form-item>
      </el-form>
    </WorkFlow>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import WorkFlow from '@/components/WorkFlow.vue'

const steps = [
  { title: '基本信息', description: '填写样品基本信息' },
  { title: '检测项目', description: '选择检测项目' },
  { title: '完成登记', description: '提交登记' }
]

const currentStep = ref(0)
const formData = reactive({
  contractNo: '',
  customerName: '',
  sampleName: '',
  sampleNo: '',
  sampleType: 'solid',
  quantity: 1,
  testItems: [],
  description: ''
})

const handlePrev = () => {
  if (currentStep.value > 0) {
    currentStep.value--
  }
}

const handleNext = () => {
  if (currentStep.value < steps.length - 1) {
    currentStep.value++
  }
}

const handleSubmit = () => {
  ElMessage.success('样品登记成功')
  currentStep.value = 0
}
</script>

<style scoped>
.sample-container {
  padding: 20px;
}
</style>
