<template>
  <div class="common-table">
    <div class="table-toolbar" v-if="$slots.toolbar">
      <slot name="toolbar"></slot>
    </div>
    <el-table
      :data="data"
      :loading="loading"
      stripe
      border
      @selection-change="handleSelectionChange"
      @sort-change="handleSortChange"
    >
      <el-table-column
        v-if="showSelection"
        type="selection"
        width="55"
        align="center"
      />
      <el-table-column
        v-if="showIndex"
        type="index"
        label="序号"
        width="60"
        align="center"
      />
      <slot name="columns"></slot>
    </el-table>
    <div class="table-pagination" v-if="showPagination">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[10, 20, 50, 100]"
        :total="total"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  data: {
    type: Array,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  },
  showSelection: {
    type: Boolean,
    default: false
  },
  showIndex: {
    type: Boolean,
    default: true
  },
  showPagination: {
    type: Boolean,
    default: true
  },
  total: {
    type: Number,
    default: 0
  },
  page: {
    type: Number,
    default: 1
  },
  limit: {
    type: Number,
    default: 20
  }
})

const emit = defineEmits(['selectionChange', 'sortChange', 'pageChange', 'query'])

const currentPage = ref(props.page)
const pageSize = ref(props.limit)

watch(() => props.page, (val) => {
  currentPage.value = val
})

watch(() => props.limit, (val) => {
  pageSize.value = val
})

const handleSelectionChange = (selection) => {
  emit('selectionChange', selection)
}

const handleSortChange = ({ prop, order }) => {
  emit('sortChange', { prop, order })
}

const handleSizeChange = (val) => {
  pageSize.value = val
  emit('pageChange', { page: currentPage.value, limit: val })
  emit('query')
}

const handleCurrentChange = (val) => {
  currentPage.value = val
  emit('pageChange', { page: val, limit: pageSize.value })
  emit('query')
}
</script>

<style scoped>
.common-table {
  background-color: #fff;
  padding: 20px;
  border-radius: 4px;
}

.table-toolbar {
  margin-bottom: 15px;
  display: flex;
  gap: 10px;
}

.table-pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
