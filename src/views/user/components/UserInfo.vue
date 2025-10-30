<template>
  <el-dialog v-model="dialogVisible" title="用户详情" align-center width="800px">
    <el-card shadow="never" class="user-card">
      <!-- 基础信息区域 -->
      <el-avatar :src="getAvatar" class="user-avatar" />
      <div class="user-info">
        <h2>{{ form.nickname || '未知用户' }}</h2>
        <el-text class="user-info-text">
          {{ form.sex === 1 ? '男' : form.sex === 0 ? '女' : '未知' }} | {{ form.age || '未知' }}岁
        </el-text>
        <br />
        <el-text class="user-info-text text">用户ID：{{ form.userId || '未知' }}</el-text>
        <div class="user-info-contact">
          <el-text>手机号：{{ form.phone || '未填写' }}</el-text>
          <el-text>地址：{{ form.address || '未填写' }}</el-text>
          <el-tag size="small" :type="form.status === '0' ? 'success' : 'danger'">
            {{ form.status === '0' ? '正常' : '停用' }}
          </el-tag>
        </div>
      </div>

      <!-- 账号信息 -->
      <h3>账号信息</h3>
      <el-descriptions border :column="2">
        <el-descriptions-item label="注册时间">{{ form.registerTime || '未知' }}</el-descriptions-item>
        <el-descriptions-item label="最后登录">{{ form.loginTime || '未登录' }}</el-descriptions-item>
      </el-descriptions>

      <!-- 个人信息 -->
      <h3>身体信息</h3>
      <el-descriptions border :column="4">
        <el-descriptions-item label="身高">{{ form.height ? form.height + 'cm' : '未填写' }}</el-descriptions-item>
        <el-descriptions-item label="体重">{{ form.weight ? form.weight + 'kg' : '未填写' }}</el-descriptions-item>
        <el-descriptions-item label="BMI">
          <span :class="getBmiClass">
            {{ form.bmi || calculateBmi() }}
          </span>
        </el-descriptions-item>
        <el-descriptions-item label="体型">
          <el-tag size="small">{{ form.bodyType || getBodyType() }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="理想体重">{{ form.idealWeight ? form.idealWeight + 'kg' : '未设置' }}</el-descriptions-item>
        <el-descriptions-item label="健身爱好">
          <el-tag size="small" v-for="(hobby, index) in getFitnessHobbies" :key="index" type="info" style="margin-right: 5px; margin-bottom: 5px;">
            {{ hobby }}
          </el-tag>
          <span v-if="!getFitnessHobbies.length">未设置</span>
        </el-descriptions-item>
      </el-descriptions>

      <!-- 健身数据 -->
      <h3>健身数据</h3>
      <el-row :gutter="16" class="fitness-stats">
        <el-col :xs="12" :md="6">
          <el-card class="stat-card">
            <el-statistic title="本周运动" :value="form.weeklyExercise || 0" suffix="次">
              <template #prefix>
                <Calendar class="stat-icon" />
              </template>
            </el-statistic>
          </el-card>
        </el-col>
        <el-col :xs="12" :md="6">
          <el-card class="stat-card">
            <el-statistic title="连续运动" :value="form.continuousDays || 0" suffix="天">
              <template #prefix>
                <Heart class="stat-icon" />
              </template>
            </el-statistic>
          </el-card>
        </el-col>
        <el-col :xs="12" :md="6">
          <el-card class="stat-card">
            <el-statistic title="消耗卡路里" :value="form.caloriesBurned || 0" suffix="kcal">
              <template #prefix>
                <Fire class="stat-icon" />
              </template>
            </el-statistic>
          </el-card>
        </el-col>
        <el-col :xs="12" :md="6">
          <el-card class="stat-card">
            <el-statistic title="运动时长" :value="form.workoutTime || 0" suffix="分钟">
              <template #prefix>
                <Clock class="stat-icon" />
              </template>
            </el-statistic>
          </el-card>
        </el-col>
      </el-row>

      <!-- 月度目标 -->
      <div class="monthly-goal-section">
        <h4>月度运动目标</h4>
        <div class="progress-container">
          <el-progress :percentage="monthlyRate" status="active" :stroke-width="20" :color="['#108ee9', '#87d068']" />
          <div class="goal-detail">
            <span>已完成 {{ form.monthlyCompleted || 0 }} 次</span>
            <span>目标 {{ form.monthlyGoal || 0 }} 次</span>
          </div>
        </div>
      </div>
    </el-card>
  </el-dialog>
</template>

<script setup lang="ts">
import {  computed } from 'vue'
import { Calendar, Clock } from '@element-plus/icons-vue'
import type { User } from '@/types/user'

const props = defineProps<{
  modelValue: boolean
  form: Partial<User>
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

const dialogVisible = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})

// 健身爱好拆分
const getFitnessHobbies = computed(() => {
  if (!props.form.fitnessHobby) return []
  return props.form.fitnessHobby.split(',').filter(hobby => hobby)
})

// BMI计算与分类
const calculateBmi = () => {
  if (!props.form.height || !props.form.weight) return '未计算'
  const height = Number(props.form.height) / 100 // 转换为米
  const weight = Number(props.form.weight)
  if (isNaN(height) || isNaN(weight) || height <= 0) return '数据异常'
  
  const bmi = (weight / (height * height)).toFixed(1)
  return bmi
}

const getBmiClass = computed(() => {
  const bmi = Number(props.form.bmi || calculateBmi())
  if (isNaN(bmi)) return ''
  return bmi >= 24 ? 'bmi-high' : 'bmi-normal'
})

// 体型判断
const getBodyType = () => {
  const bmi = Number(props.form.bmi || calculateBmi())
  if (isNaN(bmi)) return '未知'
  if (bmi < 18.5) return '偏瘦'
  if (bmi < 24) return '正常'
  if (bmi < 28) return '超重'
  return '肥胖'
}

// 月度目标完成率
const monthlyRate = computed(() => {
  if (!props.form.monthlyGoal || props.form.monthlyGoal <= 0) return 0
  const rate = (Number(props.form.monthlyCompleted || 0) / Number(props.form.monthlyGoal)) * 100
  return Math.min(100, Math.max(0, rate))
})

// 默认头像
const getAvatar = computed(() => {
  if (props.form.avatar) return props.form.avatar
  // 根据性别提供默认头像
  return props.form.sex === 1 
    ? 'https://cube.elemecdn.com/3/7c/3ea6beec643bed48b94671f6b6738db6.png'
    : 'https://cube.elemecdn.com/9/c2/f0ee8a3c7c7c51a5ced5db145fa50jpeg.jpeg'
})
</script>

<style scoped>
.user-card {
  border-radius: 10px;
  padding: 20px;
}

.user-avatar {
  width: 100px;
  height: 100px;
  margin-right: 20px;
  float: left;
}

.user-info {
  overflow: hidden;

  h2 {
    line-height: 30px;
    display: inline-block;
    margin-right: 20px;
    margin-bottom: 10px;
  }

  .user-info-text {
    color: #909399;
  }

  .text {
    line-height: 50px;
  }

  .user-info-contact {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 10px;
  }
}

.male-icon {
  color: #1890ff;
}

.female-icon {
  color: #f5222d;
}

h3 {
  border-bottom: 2px solid #e4e7ed;
  padding: 12px 0;
  margin: 20px 0 15px;
  font-size: 16px;
  clear: both;
}

.fitness-stats {
  margin: 15px 0;
}

.monthly-goal-section {
  margin: 20px 0;
}

.progress-container {
  margin-top: 10px;
}

.goal-detail {
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
  color: #666;
  font-size: 14px;
}

.bmi-high {
  color: #f5222d;
  font-weight: bold;
}

.bmi-normal {
  color: #52c41a;
}

.stat-card {
  margin-bottom: 10px;
}

.stat-icon {
  width: 16px;
  height: 16px;
}
</style>
