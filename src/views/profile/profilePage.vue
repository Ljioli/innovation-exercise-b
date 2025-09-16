<template>
  <div class="profile-header">
    <h2>个人中心</h2>
    <el-button type="primary" @click="toggleEdit" :icon="isEditing ? EditPen : Check">
      {{ isEditing ? '保存修改' : '编辑信息' }}
    </el-button>
  </div>

  <el-card>
    <div class="profile-avatar-section">
      <div class="avatar-container">
        <el-avatar :size="100" :src="userInfo.avatar" class="avatar">
          {{ userInfo.username.substring(0, 1) }}
        </el-avatar>
      </div>
      <div class="user-basic-info">
        <h3>{{ userInfo.username }}</h3>
      </div>
    </div>

    <el-divider />

    <el-form :model="isEditing ? tempUserInfo : userInfo" label-width="120px">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="真实姓名" >
            <el-input v-model="tempUserInfo.username" :disabled="!isEditing" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="联系电话">
            <el-input v-model="tempUserInfo.phone" :disabled="!isEditing" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="电子邮箱">
            <el-input v-model="tempUserInfo.email" :disabled="!isEditing" type="email" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="加入时间">
            <el-input v-model="userInfo.joinDate" disabled />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="最后登录">
            <el-input v-model="userInfo.lastLogin" disabled />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>

    <div class="profile-actions" v-if="isEditing">
      <el-button @click="cancelEdit">取消</el-button>
      <el-button type="primary" @click="saveChanges">确认保存</el-button>
    </div>
  </el-card>

</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { EditPen, Check } from '@element-plus/icons-vue'

// 定义用户信息接口
interface UserInfo {
  username: string
  email: string
  phone: string
  avatar: string
  joinDate: string
  lastLogin: string
}

// 模拟用户数据
const userInfo = reactive<UserInfo>({
  username: '系统管理员',
  email: 'admin@example.com',
  phone: '13800138000',
  avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
  joinDate: '2023-01-15',
  lastLogin: '2023-10-20 14:30:22'
})

// 编辑状态
const isEditing = ref(false)
const tempUserInfo = reactive<UserInfo>({ ...userInfo })


// 切换编辑状态
const toggleEdit = () => {
  isEditing.value = !isEditing.value
  if (isEditing.value) {
    // 复制当前数据用于编辑
    Object.assign(tempUserInfo, userInfo)
  }
}

// 保存修改
const saveChanges = () => {
  // 模拟API请求
  setTimeout(() => {
    Object.assign(userInfo, tempUserInfo)
    isEditing.value = false
    ElMessage.success('个人信息更新成功')
  }, 500)
}

// 取消编辑
const cancelEdit = () => {
  isEditing.value = false
}
</script>


<style scoped>
.profile-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.profile-avatar-section {
  display: flex;
  align-items: center;
}

.avatar-container {
  position: relative;
  margin-right: 30px;
}

.avatar {
  border: 2px solid #eee;
}

.user-basic-info h3 {
  margin: 0 0 10px 0;
  font-size: 20px;
}

.profile-actions {
  margin-top: 20px;
  text-align: right;
}
</style>