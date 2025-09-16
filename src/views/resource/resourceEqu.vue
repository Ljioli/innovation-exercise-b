<template>

  <el-form :inline="true" ref="queryRef" label-width="68px">
    <el-form-item label="器材名称">
      <el-input v-model="searchName" placeholder="请输入器材名称" clearable />
    </el-form-item>
    <el-form-item label="器材类型">
      <el-select v-model="searchType" placeholder="请选择类型" clearable>
        <el-option label="有氧器材" value="aerobic" />
        <el-option label="力量器材" value="strength" />
        <el-option label="柔韧性器材" value="flexibility" />
        <el-option label="平衡器材" value="balance" />
      </el-select>
    </el-form-item>
    <el-form-item>
      <el-button type="primary" :icon="Search" @click="handleSearch">搜索</el-button>
      <el-button :icon="Refresh" @click="resetSearch">重置</el-button>
    </el-form-item>
    <el-form-item style="float: right">
      <el-button type="primary" :icon="Plus" @click="handleAdd">
        新增器材
      </el-button>
    </el-form-item>
  </el-form>

  <!-- 器材列表 -->
  <el-table :data="filteredEquipments" style="width: 100%" highlight-current-row>
    <el-table-column type="index" label="序号" align="center" width="80" />

    <el-table-column prop="name" label="器材名称">

      <template #default="scope">
        <span>{{ scope.row.name }}</span>
      </template>
    </el-table-column>
    <el-table-column prop="type" label="器材类型" width="150" align="center">
      <template #default="scope">
        <el-tag :type="typeMap[scope.row.type as keyof typeof typeMap]" class="type-tag">
          {{ typeLabelMap[scope.row.type as keyof typeof typeLabelMap] }}
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column label="总数量" align="center">
      <template #default="scope">
        <span class="quantity">{{ calculateTotalQuantity(scope.row) }}</span>
      </template>
    </el-table-column>
    <el-table-column label="覆盖场馆" align="center">
      <template #default="scope">
        <span>{{ scope.row.venueDistributions.length }}</span>
      </template>
    </el-table-column>
    <el-table-column prop="status" label="状态" align="center">
      <template #default="scope">
        <el-tag :type="scope.row.status === 'normal' ? 'success' : 'warning'" class="status-tag">
          {{ scope.row.status === 'normal' ? '正常使用' : '部分损坏' }}
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column label="最近更新" align="center">
      <template #default="scope">
        <span>{{ getLatestUpdate(scope.row) }}</span>
      </template>
    </el-table-column>
    <el-table-column label="操作" min-width="200" align="center">
      <template #default="scope">
        <el-button size="small" @click="handleDetail(scope.row)" class="detail-btn">
          <el-icon :size="16">
            <InfoFilled />
          </el-icon> 详情
        </el-button>
        <el-button size="small" type="primary" @click="handleEdit(scope.row)" class="edit-btn">
          <el-icon :size="16">
            <Edit />
          </el-icon> 编辑
        </el-button>
        <el-button size="small" type="danger" @click="handleDelete(scope.row.id)" class="delete-btn">
          <el-icon :size="16">
            <Delete />
          </el-icon> 删除
        </el-button>
      </template>
    </el-table-column>
  </el-table>

  <!-- 分页 -->
  <div class="pagination-container">
    <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize" :page-sizes="[5, 10, 20, 50]"
      :total="filteredEquipments.length" layout="total, sizes, prev, pager, next, jumper"
      @size-change="handleSizeChange" @current-change="handleCurrentChange" />
  </div>

  <!-- 详情弹窗 -->
  <EquipmentDetail v-model:visible="detailVisible" :equipment="currentEquipment" :equipments="equipments"
    @close="handleCloseDetail" />


  <!-- 新增/编辑弹窗 -->
  <el-dialog align-center v-model="formVisible" :title="isEdit ? '编辑器材' : '新增器材'" width="600px">

    <el-form :model="formData" :rules="rules" ref="formRef" label-width="100px" class="equipment-form">
      <el-form-item label="器材名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入器材名称" />
      </el-form-item>
      <el-form-item label="器材类型" prop="type">
        <el-select v-model="formData.type" placeholder="请选择器材类型">
          <el-option label="有氧器材" value="aerobic" />
          <el-option label="力量器材" value="strength" />
          <el-option label="柔韧性器材" value="flexibility" />
          <el-option label="平衡器材" value="balance" />
        </el-select>
      </el-form-item>
      <el-form-item label="器材图片" prop="image">
        <FileUpload
          v-model="fileList"
        />
      </el-form-item>
      <el-form-item label="器材状态" prop="status" :rules="{ required: true, message: '请选择器材状态', trigger: 'change' }">
        <el-select v-model="formData.status" placeholder="请选择器材状态">
          <el-option label="正常使用" value="normal" />
          <el-option label="部分损坏" value="damaged" />
        </el-select>
      </el-form-item>
      <el-form-item label="器材简介" prop="description">
        <el-input type="textarea" v-model="formData.description" rows="4" placeholder="请输入器材简介" />
      </el-form-item>
      <el-form-item label="适用人群" prop="suitableCrowd">
        <el-input type="textarea" v-model="formData.suitableCrowd" rows="1" placeholder="请输入适用人群描述" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="formVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSave">保存</el-button>
    </template>
  </el-dialog>


</template>

<script setup lang="ts">
import { ref, computed, onMounted} from 'vue';
import {
  Plus, Search, Refresh, Edit, Delete, InfoFilled,
} from '@element-plus/icons-vue';
import EquipmentDetail from '@/views/resource/components/EquipmentDetail.vue'
import type { FormInstance, UploadUserFile } from 'element-plus';
import { getEquipments } from '@/api/equipmentApi';
import type { Equipment } from '@/types/equipment';


// 类型映射表
const typeLabelMap: Record<Equipment['type'], string> = {
  aerobic: '有氧器材',
  strength: '力量器材',
  flexibility: '柔韧性器材',
  balance: '平衡器材'
};

const typeMap: Record<Equipment['type'], 'primary' | 'success' | 'warning' | 'info'> = {
  aerobic: 'primary',
  strength: 'success',
  flexibility: 'warning',
  balance: 'info'
};


// // 模拟器材数据
// const equipments = ref<Equipment[]>([
//   {
//     id: 1,
//     name: '太空漫步机',
//     type: 'aerobic',
//     image: 'https://via.placeholder.com/200x150?text=太空漫步机',
//     description: '太空漫步机是一种模拟太空行走的有氧健身器材，能有效锻炼下肢和腰部肌肉，提高心肺功能。适用于各年龄段人群，尤其适合中老年和康复训练者使用。',
//     suitableCrowd: '各年龄段人群，尤其适合中老年和康复训练者',
//     status: 'normal',
//     venueDistributions: [
//       { venueId: 1, venueName: '河北省体育馆', quantity: 3, availableCount: 3, lastCheck: '2023-10-01' },
//       { venueId: 3, venueName: '石家庄体育中心', quantity: 2, availableCount: 1, lastCheck: '2023-10-05' }
//     ]
//   },
//   {
//     id: 2,
//     name: '跑步机',
//     type: 'aerobic',
//     image: 'https://via.placeholder.com/200x150?text=跑步机',
//     description: '跑步机是家庭及健身房常备的健身器材，通过电机带动跑带使人以不同的速度被动或主动地跑步或走动。能有效提高心肺功能，消耗卡路里。',
//     suitableCrowd: '各年龄段健身爱好者',
//     status: 'normal',
//     venueDistributions: [
//       { venueId: 1, venueName: '河北省体育馆', quantity: 5, availableCount: 4, lastCheck: '2023-09-20' },
//       { venueId: 2, venueName: '石家庄市人民广场健身区', quantity: 0, availableCount: 0, lastCheck: '2023-09-15' },
//       { venueId: 3, venueName: '石家庄体育中心', quantity: 8, availableCount: 8, lastCheck: '2023-10-08' }
//     ]
//   },
//   {
//     id: 3,
//     name: '哑铃',
//     type: 'strength',
//     image: 'https://via.placeholder.com/200x150?text=哑铃',
//     description: '哑铃是一种用于增强肌肉力量训练的简单器材，可锻炼上肢、肩部和胸部肌肉。有不同重量规格可供选择，适合各级健身爱好者使用。',
//     suitableCrowd: '成年健身爱好者，需在专业指导下使用',
//     status: 'damaged',
//     venueDistributions: [
//       { venueId: 1, venueName: '河北省体育馆', quantity: 20, availableCount: 15, lastCheck: '2023-10-10' },
//       { venueId: 3, venueName: '石家庄体育中心', quantity: 15, availableCount: 12, lastCheck: '2023-10-03' }
//     ]
//   },
//   {
//     id: 4,
//     name: '动感单车',
//     type: 'aerobic',
//     image: 'https://via.placeholder.com/200x150?text=动感单车',
//     description: '动感单车是一种结合了音乐、视觉效果等独特的充满活力的室内自行车训练课程。能有效锻炼下肢力量，提高心肺功能。',
//     suitableCrowd: '18-55岁健康人群',
//     status: 'normal',
//     venueDistributions: [
//       { venueId: 3, venueName: '石家庄体育中心', quantity: 12, availableCount: 10, lastCheck: '2023-10-15' },
//       { venueId: 4, venueName: '裕华区健身中心', quantity: 8, availableCount: 8, lastCheck: '2023-09-28' }
//     ]
//   },
//   {
//     id: 5,
//     name: '瑜伽垫',
//     type: 'flexibility',
//     image: 'https://via.placeholder.com/200x150?text=瑜伽垫',
//     description: '瑜伽垫是练习瑜伽时使用的垫子，能提供缓冲，防止运动损伤，同时防滑，便于做出各种瑜伽动作。',
//     suitableCrowd: '各年龄段人群，尤其适合女性和柔韧性训练者',
//     status: 'normal',
//     venueDistributions: [
//       { venueId: 1, venueName: '河北省体育馆', quantity: 50, availableCount: 45, lastCheck: '2023-10-01' },
//       { venueId: 2, venueName: '石家庄市人民广场健身区', quantity: 20, availableCount: 18, lastCheck: '2023-09-10' },
//       { venueId: 4, venueName: '裕华区健身中心', quantity: 30, availableCount: 29, lastCheck: '2023-10-05' },
//       { venueId: 5, venueName: '长安区体育馆', quantity: 25, availableCount: 25, lastCheck: '2023-10-12' }
//     ]
//   }
// ]);

const rules = ref({
  name: [{ required: true, message: '请输入器材名称', trigger: 'blur' }],
  type: [{ required: true, message: '请选择器材类型', trigger: 'change' }],
  image: [{ required: true, message: '请上传器材图片', trigger: 'blur' }],
  description: [{ required: true, message: '请输入器材描述', trigger: 'blur' }],
  suitableCrowd: [{ required: true, message: '请输入适用人群', trigger: 'blur' }],
  status: [{ required: true, message: '请选择器材状态', trigger: 'change' }],
})


// 搜索条件
const searchName = ref('');
const searchType = ref('');
const searchQuantity = ref('');

// 分页控制
const currentPage = ref(1);
const pageSize = ref(10);

// 弹窗状态
const detailVisible = ref(false);
const formVisible = ref(false);

const isEdit = ref(false);

const fileList = ref<UploadUserFile[]>([])

const equipments = ref<Equipment[]>([])
const getList = async () => {
  const res = await getEquipments()
  equipments.value = res.data.list.map(item => ({
    ...item,
    venueDistributions: item.venueDistributions || []
  }))
  console.log(equipments.value);
}


// 当前操作的器材
const currentEquipment = ref<Equipment>({
  id: 0,
  name: '',
  type: 'aerobic',
  image: '',
  description: '',
  suitableCrowd: '',
  status: 'normal',
  venueDistributions: []
});

// 表单数据
const formData = ref<Omit<Equipment, 'id' | 'venueDistributions'>>({
  name: '',
  type: 'aerobic',
  image: '',
  description: '',
  suitableCrowd: '',
  status: 'normal'
});

// 表单引用
const formRef = ref<FormInstance>();

// 过滤后的器材列表
const filteredEquipments = computed(() => {
  return equipments.value.filter(equipment => {
    const nameMatch = equipment.name.toLowerCase().includes(searchName.value.toLowerCase());
    const typeMatch = !searchType.value || equipment.type === searchType.value;

    // 数量范围过滤
    const totalQuantity = calculateTotalQuantity(equipment);
    let quantityMatch = true;

    if (searchQuantity.value) {
      const [min, max] = searchQuantity.value.split('-').map(Number);
      if (searchQuantity.value === '51+') {
        quantityMatch = totalQuantity >= 51;
      } else if (max) {
        quantityMatch = totalQuantity >= min && totalQuantity <= max;
      }
    }

    return nameMatch && typeMatch && quantityMatch;
  });
});



// 计算器材总数量
const calculateTotalQuantity = (equipment: Equipment) => {
  if (!equipment.venueDistributions) return 0;
  return equipment.venueDistributions.reduce((sum, item) => sum + (item.quantity || 0), 0);
};
// 获取最近更新时间
const getLatestUpdate = (equipment: Equipment) => {
  if (!equipment.venueDistributions || equipment.venueDistributions.length === 0) {
    return '未更新';
  }
  return equipment.venueDistributions
    .sort((a, b) => new Date(b.lastCheck || '').getTime() - new Date(a.lastCheck || '').getTime())[0].lastCheck || '未更新';
};

// 搜索处理
const handleSearch = () => {
  currentPage.value = 1;
  console.log('搜索条件:', {
    name: searchName.value,
    type: searchType.value,
    quantity: searchQuantity.value
  });
};

// 重置搜索
const resetSearch = () => {
  searchName.value = '';
  searchType.value = '';
  searchQuantity.value = '';
  currentPage.value = 1;
};

// 分页处理
const handleSizeChange = (size: number) => {
  pageSize.value = size;
  currentPage.value = 1;
};

const handleCurrentChange = (page: number) => {
  currentPage.value = page;
};



// 查看详情
const handleDetail = (equipment: Equipment) => {
  currentEquipment.value = { ...equipment };
  detailVisible.value = true;
};

// 关闭详情弹窗
const handleCloseDetail = () => {
  detailVisible.value = false;
};

// 新增器材
const handleAdd = () => {
  isEdit.value = false;
  formData.value = {
    name: '',
    type: 'aerobic',
    image: '',
    description: '',
    suitableCrowd: '',
    status: 'normal'
  };
  formVisible.value = true;
  formRef.value?.resetFields();
};

// 编辑器材
const handleEdit = (equipment: Equipment) => {
  isEdit.value = true;
  formData.value = {
    name: equipment.name,
    type: equipment.type,
    image: equipment.image,
    description: equipment.description,
    suitableCrowd: equipment.suitableCrowd,
    status: equipment.status
  };
  currentEquipment.value = { ...equipment };
  formVisible.value = true;
};

// 保存器材
const handleSave = async () => {
  if (!formRef.value) return;

  try {
    await formRef.value.validate();

    if (isEdit.value) {
      // 编辑操作
      const index = equipments.value.findIndex(item => item.id === currentEquipment.value.id);
      if (index !== -1) {
        equipments.value[index] = {
          ...equipments.value[index],
          ...formData.value
        };
      }
      ElMessage.success('编辑成功');
    } else {
      // 新增操作
      const newEquipment: Equipment = {
        ...formData.value,
        id: equipments.value.length + 1,
        venueDistributions: []
      };
      equipments.value.unshift(newEquipment);
      ElMessage.success('新增成功');
    }

    formVisible.value = false;
  } catch (error) {
    console.log('表单验证失败:', error);
  }
};

// 删除器材
const handleDelete = (id: number) => {
  ElMessageBox.confirm(
    '确定要删除这个器材吗？删除后将无法恢复。',
    '删除确认',
    {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning',
    }
  ).then(() => {
    equipments.value = equipments.value.filter(item => item.id !== id);
    ElMessage.success('删除成功');
  }).catch(() => {
    // 取消删除
  });
};


onMounted(() => {
  console.log('器材管理页面加载完成');
  getList()
});
</script>

<style scoped>
::v-deep .el-input,
::v-deep .el-select {
  width: 200px;
}

.el-table {
  border-radius: 4px 4px 0 0;
}

.el-table .cell {
  white-space: nowrap;
}

.equipment-name {
  display: flex;
  align-items: center;
  gap: 8px;
}

.name-image {
  border-radius: 4px;
}

.type-tag {
  padding: 3px 8px;
  font-size: 12px;
}

.status-tag {
  padding: 3px 8px;
  font-size: 12px;
}

.quantity {
  font-weight: 500;
}

.text-danger-row {
  --el-table-tr-bg-color: #fff5f5;
}

.detail-btn {
  color: #666;
  background-color: #f5f5f5;
  margin-right: 5px;
}

.edit-btn {
  margin-right: 5px;
}

.pagination-container {
  margin-top: 15px;
  text-align: right;
  padding: 10px 15px;
  border-top: 1px solid #eee;
}

.equipment-form {
  margin-top: 10px;
}

.isHidden :deep(.el-upload--picture-card) {
  display: none;
}
</style>