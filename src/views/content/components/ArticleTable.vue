<template>
  <el-table :data="data" style="width: 100%">
    <el-table-column type="selection" width="60" align="center" />
    <el-table-column label="序号" align="center" width="80">
      <template #default="scope">
        {{ (pageNum - 1) * pageSize + scope.$index + 1 }}
      </template>
    </el-table-column>
    <el-table-column label="标题" prop="title" />
    <el-table-column prop="source" label="来源" />
    <el-table-column prop="createTime" label="创建时间" align="center" />
    <el-table-column prop="publishTime" label="发布时间" align="center">
      <template #default="scope">
        {{ scope.row.publishTime || '-' }}
      </template>
    </el-table-column>
    <el-table-column prop="status" label="状态" align="center">
      <template #default="scope">
        <el-tag :type="scope.row.status === '0' ? 'success' : 'danger'">{{ scope.row.status === '0' ? '已发布' : '草稿'
          }}</el-tag>
      </template>
    </el-table-column>
    <el-table-column align="center" fixed="right" label="操作" width="150">

      <template #default="scope">
        <el-button type="primary" :icon="Edit" circle @click="handleEdit(scope.row)" show-overflow-tooltip title="编辑" />
        <el-button type="success" :icon="Upload" circle @click="open" show-overflow-tooltip title="发布" />
        <el-popconfirm title="确定要删除吗" confirm-button-text="确定" cancel-button-text="取消"
          @confirm="handleDelete(scope.row)">
          <template #reference>
            <el-button type="danger" :icon="Delete" circle show-overflow-tooltip title="删除"></el-button>
          </template>
        </el-popconfirm>
      </template>
    </el-table-column>
  </el-table>
</template>

<script setup lang="ts">
import { Edit, Delete, Upload } from '@element-plus/icons-vue'

interface News {
  title: string
  source: string
  createTime: string
  publishTime: string
  status: string
  id: number
  type: string
}

defineProps({
  data: {
    type: Array,
    required: true
  },
  pageNum: {
    type: Number,
    required: true
  },
  pageSize: {
    type: Number,
    required: true
  }
})

const emit = defineEmits(['edit', 'delete'])

const handleEdit = (row: News) => {
  emit('edit', row)
}
const open = () => {
  ElMessageBox.confirm(
    '确认要发布吗?',
    '发布文章',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }
  )
    .then(() => {
      ElMessage({
        type: 'success',
        message: '发布成功',
      })
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '发布取消',
      })
    })
}
const handleDelete = (row: News) => {
  ElMessage({
    type: 'success',
    message: '删除成功',
  })
  emit('delete', row)
}
</script>