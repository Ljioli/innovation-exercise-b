<template>
  <el-form :model="queryParams" ref="queryRef" :inline="true">
    <el-form-item label="文章标题" prop="title">
      <el-input v-model="queryParams.title" placeholder="请输入文章标题" clearable @keyup.enter="handleQuery" />
    </el-form-item>

    <el-form-item label="来源" prop="source">
      <el-input v-model="queryParams.source" placeholder="请输入来源" clearable @keyup.enter="handleQuery" />
    </el-form-item>

    <el-form-item label="状态" prop="status">
      <el-select v-model="queryParams.status" placeholder="请选择状态" clearable @change="handleQuery">
        <el-option label="已发布" :value="'0'" />
        <el-option label="草稿" :value="'1'" />
      </el-select>
    </el-form-item>

    <el-form-item>
      <el-button type="primary" :icon="Search" @click="handleQuery">搜索</el-button>
      <el-button :icon="Refresh" @click="resetQuery">重置</el-button>
    </el-form-item>
    <el-form-item style="float: right;">
      <el-button type="primary" :icon="Plus" @click="handleAdd">新增文章</el-button>
    </el-form-item>
  </el-form>

  <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
    <el-tab-pane label="时政新闻" name="时政新闻">
      <ArticleTable :data="politicsNews" :page-num="queryParams.pageNum" :page-size="queryParams.pageSize"
        @edit="handleEdit" @delete="handleDelete" />
    </el-tab-pane>
    <el-tab-pane label="热门赛事" name="热门赛事">
      <ArticleTable :data="sportsNews" :page-num="queryParams.pageNum" :page-size="queryParams.pageSize"
        @edit="handleEdit" @delete="handleDelete" />
    </el-tab-pane>
    <el-tab-pane label="政策法规" name="政策法规">
      <ArticleTable :data="sportsNews" :page-num="queryParams.pageNum" :page-size="queryParams.pageSize"
        @edit="handleEdit" @delete="handleDelete" />
    </el-tab-pane>
    <el-tab-pane label="通知公告" name="通知公告">
      <ArticleTable :data="sportsNews" :page-num="queryParams.pageNum" :page-size="queryParams.pageSize"
        @edit="handleEdit" @delete="handleDelete" />
    </el-tab-pane>

  </el-tabs>

  <AddArticle v-model:visible="dialogVisible" :title="title" :totalType="totalType" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Search, Refresh, Plus } from '@element-plus/icons-vue'
import type { TabsPaneContext } from 'element-plus'
import AddArticle from './components/AddArticle.vue'
import ArticleTable from './components/ArticleTable.vue'

const activeName = ref('时政新闻')
const dialogVisible = ref(false)
const totalType = ref(0)

const handleClick = (tab: TabsPaneContext, event: Event) => {
  console.log(tab, event)
}
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  title: '',
  source: '',
  status: '',
})

const politicsNews = ref([
  {
    title: '新闻标题1',
    source: '新闻来源1',
    createTime: '2023-01-01',
    publishTime: '2023-01-01',
    status: '0',
    id: 1,
    type: '0'
  },
  {
    title: '新闻标题3',
    source: '新闻来源3',
    createTime: '2023-01-03',
    status: '0',
    id: 3,
    type: '1'
  }
])

const sportsNews = ref([
  {
    title: '新闻标题2',
    source: '新闻来源2',
    createTime: '2023-01-02',
    publishTime: '2023-01-02',
    status: '1',
    id: 2,
    type: '2'
  },
  {
    title: '新闻标题4',
    source: '新闻来源4',
    createTime: '2023-01-04',
    status: '1',
    id: 4,
    type: '2'
  }
])

interface News {
  title: string
  source: string
  createTime: string
  publishTime: string
  status: string
  id: number
  type: string
}

const title = ref('')
const currentArticle = ref<News | null>(null)
const handleAdd = () => {
  dialogVisible.value = true
  title.value = '新增文章'
  console.log('新增')
}

const handleQuery = () => {
  console.log('搜索')
}

const resetQuery = () => {
  console.log('重置')
}

const handleEdit = (row: News) => {
  dialogVisible.value = true
  title.value = '修改文章'
  currentArticle.value = row
  //   form.value = row
  //   form.value.id = row.id
  console.log('修改', row)
}

const handleDelete = (id: number) => {
  console.log('删除', id)
}

</script>

<style scoped>
::v-deep .el-input,
::v-deep .el-select {
  width: 150px;
}

.demo-tabs {
  margin: 0 20px;
}

.demo-tabs>.el-tabs__content {
  padding: 32px;
  color: #6b778c;
  font-size: 32px;
  font-weight: 600;
}
</style>
