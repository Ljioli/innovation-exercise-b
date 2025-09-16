<template>
  <el-dialog v-model="dialogVisible" title="用户详情" align-center width="800px">
    <el-card shadow="never" class="user-card">
      <!-- 基础信息区域 -->
      <el-avatar :src="form.avatar || defaultAvatar" class="user-avatar" />
      <div class="user-info">
        <h2>{{ form.nickname }}</h2>
        <el-text class="user-info-text">
          {{ form.sex === '0' ? '女' : '男' }} | {{ form.age || 0 }}岁
        </el-text>
        <br />
        <el-text class="user-info-text text">用户ID：{{ form.userId || '未知' }}</el-text>
        <div class="user-info-contact">
          <el-text>手机号：{{ form.phone || '未填写' }}</el-text>
          <el-text>地址：{{ form.address || '未填写' }}</el-text>
          <el-tag size="small" :type="form.status === '0' ? 'success' : 'danger'">
            {{ form.status === '0' ? '正常' : '禁用' }}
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
        <el-descriptions-item label="身高">{{ form.height || '未填写' }}</el-descriptions-item>
        <el-descriptions-item label="体重">{{ form.weight || '未填写' }}</el-descriptions-item>
        <el-descriptions-item label="BMI">
          <span :class="form.bmi && parseFloat(form.bmi) > 24 ? 'bmi-high' : 'bmi-normal'">
            {{ form.bmi || '未计算' }}
          </span>
        </el-descriptions-item>
        <el-descriptions-item label="体型">
          <el-tag size="small">{{ form.bodyType || '未知' }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="理想体重">{{ form.idealWeight || '未设置' }}</el-descriptions-item>
        <el-descriptions-item label="健身爱好">
          <el-tag 
            size="small" 
            v-for="(hobby, index) in (form.fitnessHobby || '').split('、')" 
            :key="index"
            type="info"
          >
            {{ hobby }}
          </el-tag>
        </el-descriptions-item>
      </el-descriptions>

      <!-- 健身数据 -->
      <h3>健身数据</h3>
      <el-row :gutter="16" class="fitness-stats">
        <el-col :xs="12" :md="6">
          <el-card class="stat-card">
            <el-statistic 
              title="本周运动" 
              :value="fitnessData.weeklyExercise" 
              suffix="次"
            >
              <template #prefix>
                <Calendar class="stat-icon" />
              </template>
            </el-statistic>
          </el-card>
        </el-col>
        <el-col :xs="12" :md="6">
          <el-card class="stat-card">
            <el-statistic 
              title="连续运动" 
              :value="fitnessData.continuousDays" 
              suffix="天"
            >
              <template #prefix>
                <Heart class="stat-icon" />
              </template>
            </el-statistic>
          </el-card>
        </el-col>
        <el-col :xs="12" :md="6">
          <el-card class="stat-card">
            <el-statistic 
              title="消耗卡路里" 
              :value="fitnessData.caloriesBurned" 
              suffix="kcal"
            >
              <template #prefix>
                <Fire class="stat-icon" />
              </template>
            </el-statistic>
          </el-card>
        </el-col>
        <el-col :xs="12" :md="6">
          <el-card class="stat-card">
            <el-statistic 
              title="运动时长" 
              :value="fitnessData.workoutTime" 
              suffix="分钟"
            >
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
          <el-progress 
            :percentage="monthlyRate" 
            status="active" 
            :stroke-width="20"
            :color="['#108ee9', '#87d068']"
          />
          <div class="goal-detail">
            <span>已完成 {{ fitnessData.monthlyCompleted }} 次</span>
            <span>目标 {{ fitnessData.monthlyGoal }} 次</span>
          </div>
        </div>
      </div>
    </el-card>
  </el-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { 
Calendar, Clock, 
} from '@element-plus/icons-vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  form: {
    type: Object,
    default: () => ({})
  },
  fitnessData: {
    type: Object,
    default: () => ({
      weeklyExercise: 0,
      monthlyGoal: 0,
      monthlyCompleted: 0,
      continuousDays: 0,
      caloriesBurned: 0,
      workoutTime: 0
    })
  }
})

const emit = defineEmits(['update:modelValue'])

// 对话框显示状态双向绑定
const dialogVisible = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

// 计算月度目标完成率
const monthlyRate = computed(() => {
  if (!props.fitnessData.monthlyGoal) return 0
  return Math.round((props.fitnessData.monthlyCompleted / props.fitnessData.monthlyGoal) * 100)
})

// 默认头像
const defaultAvatar = 'https://cube.elemecdn.com/0/88/03b0d39580dd3fc2b5a2e67276b3jpeg.jpeg'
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
}
.user-info {
  display: inline-block;
  h2 {
    line-height: 30px;
    display: inline-block;
    margin-right: 20px;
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
</style>