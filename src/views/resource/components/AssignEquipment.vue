<template>
  <el-dialog v-model="visible" title="分配器材" width="800px">
    <div class="venue-info">
      <span>场馆名称：</span>
      <span class="venue-name">{{ props.venue?.name || "未指定场馆" }}</span>
    </div>

    <el-table :data="tableData" border>
      <el-table-column label="器材类型" prop="type">
        <template #default="scope">
          <el-select v-model="scope.row.type" placeholder="请选择器材类型" @change="handleTypeChange(scope.$index)">
            <el-option label="器材" value="equipment" />
            <el-option label="工具" value="tool" />
          </el-select>
        </template>
      </el-table-column>
      <el-table-column label="器材名称" prop="name">
        <template #default="scope">
          <el-select 
            v-model="scope.row.name" 
            placeholder="请选择器材名称" 
            :disabled="!scope.row.type"
          >
            <el-option 
              v-for="item in getFilteredEquipment(scope.row.type)" 
              :key="item.id" 
              :label="item.name" 
              :value="item.name" 
            />
          </el-select>
        </template>
      </el-table-column>
      <el-table-column label="器材数量" prop="quantity">
        <template #default="scope">
          <el-input v-model.number="scope.row.quantity" placeholder="请输入器材数量" type="number" />
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button type="primary" size="default" circle @click="addRow">
            <el-icon><Plus /></el-icon>
          </el-button>
          <el-button 
            type="danger" 
            size="default" 
            circle 
            @click="removeRow(scope.$index)"
            :disabled="tableData.length <= 1"
          >
            <el-icon><Minus /></el-icon>
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <template #footer>
      <div style="text-align: center">
        <el-space>
          <el-button @click="handleCancel">取消</el-button>
          <el-button type="primary" @click="handleAssignConfirm">确认分配</el-button>
        </el-space>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { Plus, Minus } from '@element-plus/icons-vue'
import { ref, computed } from 'vue'

// 定义器材数据类型接口
interface EquipmentItem {
  type: 'equipment' | 'tool' | '';
  name: string;
  quantity: number;
}

// 假设的器材数据
const equipmentList = ref([
  { id: 1, name: '篮球', type: 'equipment' },
  { id: 2, name: '足球', type: 'equipment' },
  { id: 3, name: '扳手', type: 'tool' },
  { id: 4, name: '螺丝刀', type: 'tool' },
  { id: 5, name: '排球', type: 'equipment' },
  { id: 6, name: '锤子', type: 'tool' },
])

// 表格数据
const tableData = ref<EquipmentItem[]>([
  { type: '', name: '', quantity: 0 }
]);

// 添加行方法
const addRow = () => {
  tableData.value.push({ type: '', name: '', quantity: 0 });
};

// 删除行方法
const removeRow = (index: number) => {
  tableData.value.splice(index, 1);
};

// 处理类型变更，清空当前行的器材名称
const handleTypeChange = (index: number) => {
  tableData.value[index].name = '';
};

// 根据类型筛选器材
const getFilteredEquipment = (type: string) => {
  if (!type) return [];
  return equipmentList.value.filter(item => item.type === type);
};

// 定义Props类型接口
interface AssignEquipmentProps {
  assignVisible: boolean;
  venue?: {
    name?: string;
    id?: number;
  };
}

// 定义Props
const props = defineProps<AssignEquipmentProps>();

// 定义Emits
const emit = defineEmits<{
  (e: 'update:assignVisible', value: boolean): void;
}>();

// 双向绑定visible
const visible = computed({
  get: () => props.assignVisible,
  set: (val) => emit('update:assignVisible', val),
});

// 取消分配
const handleCancel = () => {
  visible.value = false;
};

// 确认分配
const handleAssignConfirm = () => {
  console.log('确认分配', tableData.value);
}
</script>

<style scoped>
.venue-info {
  margin-bottom: 20px;
  padding: 16px;
  background-color: #f5f5f5;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;

  .venue-name {
    color: #409eff;
  }
}
</style>
