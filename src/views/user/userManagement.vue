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

    <el-table :data="tableData" :span="24">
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

    <pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
      v-model:limit="queryParams.pageSize" @pagination="getList" />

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
            <el-radio label="男">男</el-radio>
            <el-radio label="女">女</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="年龄" prop="age"   >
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
        <el-form-item label="健身爱好" prop="fitnessHobby"  >
          <el-input v-model="form.fitnessHobby" />
        </el-form-item>
        <el-form-item label="本周运动次数" prop="weeklyExercise">
          <el-input v-model="form.weeklyExercise" />
        </el-form-item>
        <el-form-item label="连续运动天数" prop="continuousDays">
          <el-input v-model="form.continuousDays" />
        </el-form-item>
        <el-form-item label="消耗卡路里数" prop="caloriesBurned">
          <el-input v-model="form.caloriesBurned" />
        </el-form-item>
        <el-form-item label="运动总时长" prop="workoutTime">
          <el-input v-model="form.workoutTime" />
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
    <UserInfo 
    v-model="infoDialogVisible" 
    :form="form" 
    :fitness-data="currentFitnessData" 
  />
</template>

<script setup name="Info" lang="ts">
import { ref, reactive } from 'vue'
import UserInfo from '@/views/user/components/UserInfo.vue'
import { Search, Refresh, Plus } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'

// 用户类型定义
interface User {
  userId?: string
  nickname: string
  phone: string
  address: string
  registerTime?: string
  loginTime?: string
  status?: string
  sex?: string
  age?: number
  avatar?: string
  height?: string
  weight?: string
  bmi?: string
  bodyType?: string
  idealWeight?: string
  fitnessHobby?: string
  weeklyExercise?: number
  continuousDays?: number
  caloriesBurned?: number
  workoutTime?: number
}

// 健身数据接口定义
interface FitnessData {
  weeklyExercise: number; // 本周运动次数
  monthlyGoal: number;    // 月度目标
  monthlyCompleted: number; // 已完成
  continuousDays: number; // 连续运动天数
  caloriesBurned: number; // 本周消耗卡路里
  workoutTime: number;    // 本周运动时长(分钟)
}

// 新增健身数据状态
const currentFitnessData = ref<FitnessData>({
  weeklyExercise: 0,
  monthlyGoal: 0,
  monthlyCompleted: 0,
  continuousDays: 0,
  caloriesBurned: 0,
  workoutTime: 0
})

// 状态管理
const centerDialogVisible = ref(false)
const infoDialogVisible = ref(false)
const infoRef = ref<FormInstance>()
const total = ref(10)
const title = ref('')

// 查询参数
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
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
  weeklyExercise: undefined,
  continuousDays: undefined,
  caloriesBurned: undefined,
  workoutTime: undefined,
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

// 模拟表格数据
const tableData: User[] = [
  {
    userId: '2000553335',
    nickname: 'Tom',
    phone: '13800000000',
    address: '北京市海淀区',
    loginTime: '2023-05-03 12:00:00',
    registerTime: '2023-05-03',
    status: '0',
    sex: '1', // 1-男 0-女
    age: 28,
    avatar: 'https://cube.elemecdn.com/3/7c/3ea6beec643bed48b94671f6b6738db6.png',
    height: '182cm',
    weight: '70kg',
    bmi: '22.8',
    bodyType: '正常',
    idealWeight: '70kg',
    fitnessHobby: '跑步',
  },
  {
    userId: '2000553336',
    nickname: 'Jerry',
    phone: '13855552000',
    address: '北京市朝阳区',
    loginTime: '2023-05-03 14:30:00',
    registerTime: '2023-05-02',
    status: '0',
    sex: '0',
    age: 25,
    avatar: 'https://cube.elemecdn.com/9/c2/f0ee8a3c7c7c51a5ced5db145fa50jpeg.jpeg',
    height: '165cm',
    weight: '50kg',
    bmi: '18.4',
    bodyType: '偏瘦',
    idealWeight: '55kg',
    fitnessHobby: '瑜伽',
  },
]

// 模拟健身数据映射表
const fitnessDataMap: Record<string, FitnessData> = {
  '2000553335': {
    weeklyExercise: 4,
    monthlyGoal: 15,
    monthlyCompleted: 9,
    continuousDays: 7,
    caloriesBurned: 3200,
    workoutTime: 240
  },
  '2000553336': {
    weeklyExercise: 3,
    monthlyGoal: 12,
    monthlyCompleted: 8,
    continuousDays: 5,
    caloriesBurned: 1800,
    workoutTime: 180
  }
}


// 详情功能
const handleInfo = (row: User) => {
  infoDialogVisible.value = true
  Object.assign(form, JSON.parse(JSON.stringify(row)))
  // 加载对应用户的健身数据
  currentFitnessData.value = fitnessDataMap[row.userId as string] || {
    weeklyExercise: 0,
    monthlyGoal: 0,
    monthlyCompleted: 0,
    continuousDays: 0,
    caloriesBurned: 0,
    workoutTime: 0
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
  // 深拷贝行数据到表单
  Object.assign(form, JSON.parse(JSON.stringify(row)))
    // 加载健身数据
  const fitnessData = fitnessDataMap[row.userId as string] || {
    weeklyExercise: 0,
    monthlyGoal: 0,
    monthlyCompleted: 0,
    continuousDays: 0,
    caloriesBurned: 0,
    workoutTime: 0
  }
  
  // 将健身数据赋值到表单
  form.weeklyExercise = fitnessData.weeklyExercise
  form.continuousDays = fitnessData.continuousDays
  form.caloriesBurned = fitnessData.caloriesBurned
  form.workoutTime = fitnessData.workoutTime
}

// 提交表单（新增/修改）
const submitForm = async () => {
  if (!infoRef.value) return
  try {
    await infoRef.value.validate()
    if (form.userId) {
      // 修改现有用户
      const index = tableData.findIndex(item => item.userId === form.userId)
      if (index !== -1) {
        tableData[index] = { ...tableData[index], ...form }
      }
      console.log('修改用户:', form)
      ElMessage.success('修改成功')
    } else {
      // 新增用户
      const newUser = { 
        ...form, 
        userId: `2000${Date.now().toString().slice(-6)}`,
        registerTime: new Date().toLocaleDateString(),
        status: '0' // 默认状态为正常
      }
      tableData.unshift(newUser)
      console.log('新增用户:', newUser)
      ElMessage.success('新增成功')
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
  form.weeklyExercise = undefined
  form.continuousDays = undefined
  form.caloriesBurned = undefined
  form.workoutTime = undefined
  infoRef.value?.resetFields()
}

// 删除功能
const handleDelete = (row: User) => {
  const index = tableData.findIndex(item => item.userId === row.userId)
  if (index !== -1) {
    tableData.splice(index, 1)
  }
  console.log(`用户${row.userId}已删除`)
  ElMessage.success('删除成功')
}


// 重置密码功能
const handleResetPassword = (row: User) => {
  console.log(`用户${row.userId}密码已重置为123456`)
  ElMessage.success('密码已重置为123456')
}

// 刷新列表
const getList = async () => {
  console.log('刷新列表')
}

// 搜索功能
const handleQuery = () => {
  console.log('搜索:', queryParams.value)
}

// 重置功能
const resetQuery = () => {
  queryParams.value.name = null
  console.log('重置搜索条件')
}

const cancel = () => {
  centerDialogVisible.value = false
}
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
</style>