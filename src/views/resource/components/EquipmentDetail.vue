<template>
  <el-dialog align-center v-model="detailVisible" :title="`${props.equipment.name || ''} 详情`" width="900px"
    :before-close="handleCloseDetail" style="height: 600px;overflow-y: auto;">
    <!-- 器材基本信息 -->
    <div class="detail-header">
      <el-image :src="props.equipment.image || 'https://via.placeholder.com/300x300?text=暂无图片'" fit="contain"
        class="detail-image" fallback-src="https://via.placeholder.com/300x300?text=暂无图片" />
      <div class="detail-info">
        <div class="info-header">
          <h3>{{ props.equipment.name }}</h3>
        </div>
        <div class="info-grid">
          <div class="info-item">
            <span class="label">总数量：</span>
            <span class="value">{{ calculateTotalQuantity(props.equipment) }} 件</span>
          </div>
          <div class="info-item">
            <span class="label">覆盖场馆：</span>
            <span class="value">{{ props.equipment.venueDistributions?.length || 0 }} 个</span>
          </div>
          <div class="info-item">
            <span class="label">状态：</span>
            <span class="value">
              <el-tag :type="props.equipment.status === 'normal' ? 'success' : 'warning'">
                {{ props.equipment.status === 'normal' ? '正常使用' : '部分损坏' }}
              </el-tag>
            </span>
          </div>
          <div class="info-item">
            <span class="label">最近更新：</span>
            <span class="value">{{ getLatestUpdate(props.equipment) }}</span>
          </div>
        </div>
        <div class="info-section">
          <span class="label block">简介：</span>
          <p class="value">{{ props.equipment.description || '暂无描述' }}</p>
        </div>
        <div class="info-section">
          <span class="label block">适用人群：</span>
          <p class="value">{{ props.equipment.suitableCrowd || '暂无信息' }}</p>
        </div>
      </div>
    </div>

    <!-- 场馆分布信息 -->
    <div class="venue-distribution">
      <div class="distribution-header">
        <h3>场馆分布详情</h3>
      </div>
      <el-table :data="props.equipment.venueDistributions" border style="width: 100%; margin-top: 10px"
        empty-text="该器材未分配到任何场馆">
        <el-table-column prop="venueId" label="场馆ID" width="80" align="center" />
        <el-table-column prop="venueName" label="场馆名称" min-width="150" />
        <el-table-column prop="quantity" label="数量" width="100" align="center">
          <template #default="scope">
            <span :class="scope.row.quantity === 0 ? 'text-danger' : ''">
              {{ scope.row.quantity }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="availableCount" label="可用数量" width="100" align="center" />
        <el-table-column prop="lastCheck" label="最近更新" width="160" align="center" />
        <el-table-column label="操作" width="120" align="center">
          <template #default="scope">
            <el-button size="small" @click="handleEditVenueQuantity(props.equipment.id, scope.row)">
              调整
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </el-dialog>

  <!-- 调整场馆数量弹窗 -->
  <el-dialog v-model="quantityVisible" title="调整器材数量" width="400px">
    <el-form :model="quantityForm" ref="quantityRef" label-width="100px">
      <el-form-item label="场馆名称" prop="venueName">
        <el-input v-model="quantityForm.venueName" disabled />
      </el-form-item>
      <el-form-item label="器材数量" prop="quantity" :rules="{
        required: true,
        message: '请输入数量',
        trigger: 'blur',
        type: 'number',
        min: 0
      }">
        <el-input v-model.number="quantityForm.quantity" type="number" min="0" />
      </el-form-item>
      <el-form-item label="可用数量" prop="availableCount" :rules="{
        required: true,
        message: '请输入可用数量',
        trigger: 'blur',
        type: 'number',
        min: 0,
        validator: validateAvailableCount
      }">
        <el-input v-model.number="quantityForm.availableCount" type="number" min="0" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="quantityVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSaveQuantity">保存</el-button>
    </template>
  </el-dialog>

</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { FormItemRule } from 'element-plus'

interface VenueDistribution {
  venueId: number;
  venueName: string;
  quantity: number;
  availableCount: number;
  lastCheck: string;
}

interface Equipment {
  id: number;
  name: string;
  type: 'aerobic' | 'strength' | 'flexibility' | 'balance';
  image: string;
  description: string;
  suitableCrowd: string;
  status: 'normal' | 'damaged';
  venueDistributions: VenueDistribution[];
}

const props = defineProps<{
  visible: boolean;
  equipment: Equipment;
  equipments: Equipment[];
}>()


const equipments = ref<Equipment[]>(props.equipments);

const detailVisible = ref(props.visible)
const quantityVisible = ref(false);
const quantityRef = ref();

// 监听外部visible变化
watch(() => props.visible, (newVal) => {
  detailVisible.value = newVal
})

const emit = defineEmits(['close'])

// 关闭弹窗
const handleCloseDetail = () => {
  emit('close')
}

// 数量调整表单
const quantityForm = ref<VenueDistribution & { equipmentId: number }>({
  equipmentId: 0,
  venueId: 0,
  venueName: '',
  quantity: 0,
  availableCount: 0,
  lastCheck: ''
});

// 计算器材总数量
const calculateTotalQuantity = (equipment: Equipment) => {
  return equipment.venueDistributions.reduce((sum, item) => sum + item.quantity, 0);
};

// 获取最近更新时间
const getLatestUpdate = (equipment: Equipment) => {
  if (!equipment.venueDistributions.length) return '未分配';
  return equipment.venueDistributions
    .sort((a, b) => new Date(b.lastCheck).getTime() - new Date(a.lastCheck).getTime())[0].lastCheck;
};

// 编辑场馆器材数量
const handleEditVenueQuantity = (equipmentId: number, distribution: VenueDistribution) => {
  quantityForm.value = {
    ...distribution,
    equipmentId
  };
  quantityVisible.value = true;
  quantityRef.value?.resetFields();
};

// 修正验证函数参数类型
const validateAvailableCount = (
  rule: FormItemRule,
  value: number,
  callback: (error?: string | Error) => void
) => {
  if (value > quantityForm.value.quantity) {
    callback(new Error('可用数量不能大于总数量'));
  } else {
    callback();
  }
};

// 保存数量调整
const handleSaveQuantity = async () => {
  if (!quantityRef.value) return;

  try {
    await quantityRef.value.validate();

    const equipmentIndex = equipments.value.findIndex((item: Equipment) =>
      item.id === quantityForm.value.equipmentId
    );

    if (equipmentIndex !== -1) {
      const distributionIndex = equipments.value[equipmentIndex].venueDistributions
        .findIndex((d: VenueDistribution) => d.venueId === quantityForm.value.venueId);

      if (distributionIndex !== -1) {
        // 更新数量和时间
        equipments.value[equipmentIndex].venueDistributions[distributionIndex] = {
          ...quantityForm.value,
          lastCheck: new Date().toISOString().split('T')[0]
        };

        ElMessage.success('数量调整成功');
        quantityVisible.value = false;
      }
    }
  } catch (error) {
    console.log('表单验证失败:', error);
  }
};
</script>

<style scoped>
.equipment-detail-dialog {
  height: 100px;
  overflow-y: auto;
}

.detail-header {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.detail-image {
  width: 260px;
  height: 260px;
  border-radius: 4px;
  background-color: #f5f5f5;
}

.detail-info {
  flex: 1;
  min-width: 260px;
}

.info-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.detail-type-tag {
  padding: 4px 10px;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 10px 20px;
  margin-bottom: 20px;
}

.info-item {
  display: flex;
  align-items: center;
}

.label {
  color: #666;
  margin-right: 8px;
  white-space: nowrap;
}

.block {
  display: block;
  margin-bottom: 5px;
}

.info-section {
  margin-bottom: 15px;
  line-height: 1.6;
}

.venue-distribution {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px dashed #eee;
}

.distribution-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}
</style>