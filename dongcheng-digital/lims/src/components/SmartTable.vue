<template>
  <div class="smart-table">
    <!-- 搜索和筛选 -->
    <div class="table-header">
      <div class="search-box">
        <el-input 
          v-model="searchText" 
          placeholder="搜索..." 
          prefix-icon="Search"
          @input="handleSearch"
        />
      </div>
      <div class="filter-tags">
        <el-tag 
          v-for="filter in activeFilters" 
          :key="filter.key" 
          closable 
          @close="removeFilter(filter.key)"
        >
          {{ filter.label }}
        </el-tag>
      </div>
      <div class="table-actions">
        <el-button type="primary" size="small" @click="showColumns = !showColumns">
          <span>⚙️</span> 列设置
        </el-button>
      </div>
    </div>

    <!-- 列选择器 -->
    <div class="columns-panel" v-if="showColumns">
      <el-checkbox-group v-model="selectedColumns">
        <el-checkbox 
          v-for="col in columns" 
          :key="col.prop" 
          :label="col.prop"
        >
          {{ col.label }}
        </el-checkbox>
      </el-checkbox-group>
    </div>

    <!-- 多维表格 -->
    <div class="table-container">
      <table class="multi-dim-table">
        <thead>
          <tr>
            <th 
              v-for="col in visibleColumns" 
              :key="col.prop"
              :class="{ 'sortable': col.sortable }"
              @click="handleSort(col.prop)"
            >
              <span>{{ col.label }}</span>
              <span v-if="col.sortable" class="sort-icon">
                {{ sortField === col.prop ? (sortOrder === 'asc' ? '↑' : '↓') : '↕' }}
              </span>
            </th>
            <th class="action-column">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr 
            v-for="(row, index) in filteredData" 
            :key="index"
            :class="{ 'highlight-row': row.highlight }"
            @click="handleRowClick(row)"
          >
            <td v-for="col in visibleColumns" :key="col.prop">
              <template v-if="col.type === 'status'">
                <el-tag :type="getStatusType(row[col.prop])" size="small">
                  {{ row[col.prop] }}
                </el-tag>
              </template>
              <template v-else-if="col.type === 'date'">
                <span class="date-format">{{ formatDate(row[col.prop]) }}</span>
              </template>
              <template v-else-if="col.type === 'number'">
                <span class="number-format">{{ row[col.prop] }}</span>
              </template>
              <template v-else-if="col.type === 'icon'">
                <span class="icon-cell">{{ row[col.prop] }}</span>
              </template>
              <template v-else>
                {{ row[col.prop] }}
              </template>
            </td>
            <td class="action-column">
              <el-button-group size="small">
                <el-button type="text" @click.stop="viewDetail(row)">查看</el-button>
                <el-button type="text" @click.stop="editRow(row)">编辑</el-button>
                <el-button type="text" @click.stop="deleteRow(row)">删除</el-button>
              </el-button-group>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- 空状态 -->
      <div class="empty-state" v-if="filteredData.length === 0">
        <div class="empty-icon">📭</div>
        <div class="empty-text">暂无数据</div>
      </div>
    </div>

    <!-- 分页 -->
    <div class="table-footer">
      <div class="page-info">
        共 {{ filteredData.length }} 条记录
      </div>
      <el-pagination
        :current-page="currentPage"
        :page-size="pageSize"
        :total="filteredData.length"
        layout="prev, pager, next, jumper"
        @current-change="handlePageChange"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  columns: {
    type: Array,
    default: () => []
  },
  data: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['row-click', 'view', 'edit', 'delete'])

const searchText = ref('')
const showColumns = ref(false)
const sortField = ref('')
const sortOrder = ref('asc')
const currentPage = ref(1)
const pageSize = ref(10)
const activeFilters = ref([])

const selectedColumns = ref(props.columns.map(c => c.prop))

const visibleColumns = computed(() => 
  props.columns.filter(col => selectedColumns.value.includes(col.prop))
)

const filteredData = computed(() => {
  let result = [...props.data]
  
  // 搜索过滤
  if (searchText.value) {
    const search = searchText.value.toLowerCase()
    result = result.filter(row => 
      visibleColumns.value.some(col => 
        String(row[col.prop]).toLowerCase().includes(search)
      )
    )
  }
  
  // 排序
  if (sortField.value) {
    result.sort((a, b) => {
      const aVal = a[sortField.value]
      const bVal = b[sortField.value]
      if (sortOrder.value === 'asc') {
        return aVal > bVal ? 1 : -1
      }
      return aVal < bVal ? 1 : -1
    })
  }
  
  return result
})

const handleSearch = () => {
  currentPage.value = 1
}

const handleSort = (field) => {
  if (sortField.value === field) {
    sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortField.value = field
    sortOrder.value = 'asc'
  }
}

const handlePageChange = (page) => {
  currentPage.value = page
}

const handleRowClick = (row) => {
  emit('row-click', row)
}

const viewDetail = (row) => {
  emit('view', row)
}

const editRow = (row) => {
  emit('edit', row)
}

const deleteRow = (row) => {
  emit('delete', row)
}

const removeFilter = (key) => {
  activeFilters.value = activeFilters.value.filter(f => f.key !== key)
}

const getStatusType = (status) => {
  const types = {
    '待处理': 'danger',
    '处理中': 'warning',
    '已完成': 'success',
    '已取消': 'info'
  }
  return types[status] || 'info'
}

const formatDate = (date) => {
  if (!date) return ''
  return new Date(date).toLocaleDateString('zh-CN')
}
</script>

<style scoped>
.smart-table {
  background: white;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 4px 20px rgba(255, 181, 186, 0.1);
}

.table-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.search-box {
  flex: 1;
  max-width: 300px;
}

.filter-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.table-actions {
  margin-left: auto;
}

.columns-panel {
  background: #FAFAFA;
  padding: 15px;
  border-radius: 10px;
  margin-bottom: 16px;
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

.table-container {
  overflow-x: auto;
  border-radius: 10px;
  border: 1px solid #E8E8E8;
}

.multi-dim-table {
  width: 100%;
  border-collapse: collapse;
}

.multi-dim-table th,
.multi-dim-table td {
  padding: 12px 15px;
  text-align: left;
  border-bottom: 1px solid #F0F0F0;
}

.multi-dim-table th {
  background: linear-gradient(135deg, #FFF8E1 0%, #FFECB3 100%);
  font-weight: 600;
  color: #5D4E6D;
  font-size: 14px;
  position: sticky;
  top: 0;
  z-index: 1;
}

.multi-dim-table th.sortable {
  cursor: pointer;
  user-select: none;
}

.sort-icon {
  margin-left: 5px;
  font-size: 12px;
  color: #999;
}

.multi-dim-table tbody tr:hover {
  background: #FFF5F5;
}

.multi-dim-table tbody tr.highlight-row {
  background: linear-gradient(135deg, #FFF0F0 0%, #FFE4E6 100%);
}

.action-column {
  width: 120px;
}

.date-format {
  color: #7D6E8D;
  font-size: 13px;
}

.number-format {
  font-weight: 600;
  color: #5D4E6D;
}

.icon-cell {
  font-size: 18px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 15px;
}

.empty-text {
  color: #999;
  font-size: 14px;
}

.table-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 16px;
  padding: 10px;
  background: #FAFAFA;
  border-radius: 10px;
}

.page-info {
  font-size: 13px;
  color: #7D6E8D;
}
</style>