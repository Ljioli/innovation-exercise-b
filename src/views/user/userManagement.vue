<template>
  <div class="app-container">
    <el-form :inline="true" :model="queryParams" class="demo-form-inline">
      <el-row :gutter="10" class="header-row">
        <el-col :span="1.5">
          <el-button type="primary" plain :icon="Plus" @click="handleAdd">新增</el-button>
        </el-col>
        <div class="header-row">
          <el-col :span="1.5">
            <el-input v-model="queryParams.name" placeholder="请输入姓名" clearable />
          </el-col>
          <el-col :span="1.5">
            <el-button type="primary" :icon="Search" @click="handleQuery">搜索</el-button>
            <el-button :icon="Refresh" @click="resetQuery">重置</el-button>
          </el-col>
        </div>
      </el-row>
    </el-form>

    <el-table :data="paginatedTableData" :span="24">
      <el-table-column label="序号" align="center" width="80" prop="id">
        <template #default="scope">
          {{ (queryParams.pageNum - 1) * queryParams.pageSize + scope.$index + 1 }}
        </template>
      </el-table-column>
      <el-table-column align="left" prop="userId" label="用户ID" />
      <el-table-column align="left" prop="nickname" label="用户昵称" />
      <el-table-column align="left" prop="phone" label="手机号" />
      <el-table-column align="left" prop="address" label="地址" />
      <el-table-column align="left" prop="registerTime" label="注册时间" />
      <el-table-column align="left" prop="loginTime" label="登录时间" />
      <el-table-column align="center" prop="status" label="状态">
        <template #default="scope">
          <el-switch v-model="scope.row.status" inline-prompt :active-value="'0'" :inactive-value="'1'" active-text="正常"
            inactive-text="停用" />
        </template>
      </el-table-column>

      <el-table-column align="center" fixed="right" label="操作" min-width="200">
        <template #default="scope">
          <el-button link type="primary" size="small" @click="handleInfo(scope.row)">
            详情
          </el-button>
          <el-button link type="primary" size="small" @click="handleEdit(scope.row)">修改</el-button>
          <el-popconfirm title='确定要删除吗' @confirm="handleDelete(scope.row)" confirm-button-text="确定"
            cancel-button-text="取消">

            <template #reference>
              <el-button link type="primary" size="small">删除</el-button>
            </template>
          </el-popconfirm>

          <el-popconfirm title="确定要将密码重置为123456吗？" @confirm="handleResetPassword(scope.row)" confirm-button-text="确定"
            cancel-button-text="取消">
            <template #reference>
              <el-button link type="primary" size="small">重置密码</el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination v-model:current-page="queryParams.pageNum" v-model:page-size="queryParams.pageSize"
      :page-sizes="[2, 10, 15, 20]" :total="total" layout="total, sizes, prev, pager, next, jumper"
      @size-change="handleSizeChange" @current-change="handleCurrentChange" />

    <!-- 添加或修改弹窗 -->
    <el-dialog v-model="centerDialogVisible" :title="title" width="500" align-center>
      <el-form ref="infoRef" :model="form" :rules="rules" label-width="auto" style="max-width: 600px">
        <el-form-item label="用户ID" v-if="form.userId">
          <el-input v-model="form.userId" disabled />
        </el-form-item>
        <el-form-item label="用户昵称" prop="nickname">
          <el-input v-model="form.nickname" />
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="form.phone" />
        </el-form-item>
        <el-form-item label="地址" prop="address">
          <el-input v-model="form.address" />
        </el-form-item>

        <el-form-item label="性别" prop="sex">
          <el-radio-group v-model="form.sex">
            <el-radio :label="1">男</el-radio>
            <el-radio :label="0">女</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="年龄" prop="age">
          <el-input v-model="form.age" />
        </el-form-item>
        <el-form-item label="身高" prop="height">
          <el-input v-model="form.height" />
        </el-form-item>
        <el-form-item label="体重" prop="weight">
          <el-input v-model="form.weight" />
        </el-form-item>
        <el-form-item label="理想体重" prop="idealWeight">
          <el-input v-model="form.idealWeight" />
        </el-form-item>
        <el-form-item label="健身爱好" prop="fitnessHobby">
          <el-input v-model="form.fitnessHobby" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitForm">确 定 </el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>

  <!-- 详情弹窗 -->
  <UserInfo v-model="infoDialogVisible" :form="form" />
</template>

<script setup name="Info" lang="ts">
import { ref, reactive, onMounted, computed } from 'vue'
import UserInfo from '@/views/user/components/UserInfo.vue'
import { Search, Refresh, Plus } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { User } from '@/types/user'
import { getUserListService, addUserService, updateUserService, deleteUserService, getUserDetailService, resetPasswordService, getUserListByNameService } from '@/api/userApi'

// 状态管理
const centerDialogVisible = ref(false)
const infoDialogVisible = ref(false)
const infoRef = ref<FormInstance>()
const total = ref(10)
const title = ref('')

// 查询参数
const queryParams = ref({
  pageNum: 1,
  pageSize: 2,
  name: null,
})

// 表单数据
const form = reactive<User>({
  nickname: '',
  phone: '',
  address: '',
  sex: '',
  age: undefined,
  height: '',
  weight: '',
  bmi: '',
  bodyType: '',
  idealWeight: '',
  fitnessHobby: '',
  continuousDays: 0,
  caloriesBurned: 0,
  workoutTime: 0,
  weeklyExercise: 0,
  monthlyGoal: 0,
  monthlyCompleted: 0,
  userId: '',
})

// 表单验证规则
const rules = reactive<FormRules<User>>({
  nickname: [
    { required: true, message: '请输入用户昵称', trigger: 'blur' },
    { min: 2, max: 10, message: '长度在 2 到 10 个字符', trigger: 'blur' },
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的11位手机号', trigger: 'blur' }
  ],
  address: [{ required: true, message: '请输入地址', trigger: 'blur' }],
  sex: [{ required: true, message: '请选择性别', trigger: 'change' }],
  age: [{ required: true, message: '请输入年龄', trigger: 'blur' }],
  height: [{ required: true, message: '请输入身高', trigger: 'blur' }],
  weight: [{ required: true, message: '请输入体重', trigger: 'blur' }],
  idealWeight: [{ required: true, message: '请输入理想体重', trigger: 'blur' }]
})

// 详情功能
const handleInfo = async (row: User) => {
  infoDialogVisible.value = true
  try {
    const response = await getUserDetailService(row.userId as string)
    Object.assign(form, response.data.data)
  } catch (error) {
    console.error('获取用户详情失败:', error)
    ElMessage.error('获取用户详情失败，请稍后重试')
    return
  }
}

// 新增功能
const handleAdd = () => {
  resetForm()
  centerDialogVisible.value = true
  title.value = '新增用户'
}

// 修改功能
const handleEdit = (row: User) => {
  centerDialogVisible.value = true
  title.value = '修改用户'
  Object.assign(form, JSON.parse(JSON.stringify(row)))
}

// 提交表单（新增/修改）
const submitForm = async () => {
  if (!infoRef.value) return
  try {
    await infoRef.value.validate()
    if (form.userId) {
      // 修改现有用户
      await updateUserService(form.userId, {
        ...form
      })

      ElMessage.success('修改成功')
    } else {
      // 新增用户
      try {
        await addUserService({
          ...form
        })
        ElMessage.success('新增成功')
      } catch (error) {
        console.error('新增用户失败:', error)
        ElMessage.error('新增用户失败，请稍后重试')
        return
      }
    }
    centerDialogVisible.value = false
    getList()
  } catch (error) {
    console.log('表单验证失败:', error)
  }
}

// 重置表单
const resetForm = () => {
  form.userId = ''
  form.nickname = ''
  form.phone = ''
  form.address = ''
  form.sex = ''
  form.age = undefined
  form.avatar = ''
  form.height = ''
  form.weight = ''
  form.bmi = ''
  form.bodyType = ''
  form.idealWeight = ''
  form.fitnessHobby = ''
  infoRef.value?.resetFields()
}

// 删除功能
const handleDelete = async (row: User) => {
  const index = tableData.value.findIndex(item => item.userId === row.userId)
  if (index !== -1) {
    tableData.value.splice(index, 1)
  }
  try {
    await deleteUserService(row.userId as string)
    console.log(`用户${row.userId}已删除`)
    ElMessage.success('删除成功')
  } catch (error) {
    console.error('删除用户失败:', error)
    ElMessage.error('删除用户失败，请稍后重试')
    return
  }
}


// 重置密码功能
const handleResetPassword = async (row: User) => {
  try {
    await resetPasswordService(row.userId as string)
    ElMessage.success('密码已重置为123456')
  } catch (error) {
    console.error('重置密码失败:', error)
    ElMessage.error('重置密码失败，请稍后重试')
    return
  }
}


const tableData = ref<User[]>([])

// 计算当前页应该显示的数据 - 前端分页实现
const paginatedTableData = computed(() => {
  // 前端分页逻辑：从完整数据中截取当前页的数据
  const startIndex = (queryParams.value.pageNum - 1) * queryParams.value.pageSize
  const endIndex = startIndex + queryParams.value.pageSize
  return tableData.value.slice(startIndex, endIndex)
})

// 刷新列表
const getList = async () => {
  try {
    const response = await getUserListService()
    tableData.value = response.data.data || []
    if (response.data.total !== undefined) {
      total.value = response.data.total
    }
    total.value = tableData.value.length
  } catch (error) {
    console.error('获取用户列表失败:', error)
  }
}

// 分页处理函数
const handleSizeChange = (size: number) => {
  queryParams.value.pageSize = size
  queryParams.value.pageNum = 1
}

const handleCurrentChange = (current: number) => {
  queryParams.value.pageNum = current
}

// 搜索功能
const handleQuery = async () => {
  try {
    const response = await getUserListByNameService(queryParams.value.name || '')
    tableData.value = response.data.data || []
    queryParams.value.pageNum = 1
    total.value = tableData.value.length
  } catch (error) {
    console.error('根据姓名查询用户列表失败:', error)
  }
}

// 重置功能
const resetQuery = () => {
  queryParams.value.name = null
  queryParams.value.pageNum = 1
  getList()
}

const cancel = () => {
  centerDialogVisible.value = false
}

onMounted(() => {
  getList()
})
</script>

<style scoped>
.demo-form-inline .el-input {
  --el-input-width: 220px;
}

.header-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.el-pagination {
  margin-top: 20px;
  justify-content: flex-end;
}
</style>