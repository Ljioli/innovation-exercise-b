<template>
  <div>
    <el-container>
      <el-container>
        <el-header>
          <el-form :model="queryParams" ref="queryRef" :inline="true">
            <el-form-item label="全部：" prop="status">
              <el-select v-model="selectValue1" placeholder="Select" style="width: 150px;margin-right: 10px">
                <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
              <el-select v-model="selectValue2" placeholder="Select" style="width: 150px;margin-right: 10px">
                <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
              <el-select v-model="selectValue3" placeholder="Select" style="width: 150px;">
                <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" :icon="Search" @click="handleQuery">搜索</el-button>
              <el-button :icon="Refresh" @click="resetQuery">重置</el-button>
            </el-form-item>
            <el-form-item style="float: right;">
              <el-button type="primary" :icon="Plus" @click="handleAdd">新增场馆</el-button>
            </el-form-item>
          </el-form>
        </el-header>

        <div class="sports-venue-container">
          <el-card v-for="venue in venues" :key="venue.id" class="venue-card">
            <!-- 图片区域 -->
            <div class="venue-image-container">
              <img :src="venue.image" class="venue-image" />
              <div class="venue-name-overlay">{{ venue.name }}</div>
              <div class="venue-actions">
                <el-icon class="action-icon" @click="handleAssign(venue)">
                  <Bicycle />
                </el-icon>
                <el-icon class="action-icon" @click="handleEdit(venue)">
                  <Edit />
                </el-icon>
                <el-icon class="action-icon" @click="handleDelete(venue.id)">
                  <Delete />
                </el-icon>
              </div>
            </div>

            <!-- 内容区域 -->
            <div>
              <div class="info-item">
                <el-icon>
                  <Location />
                </el-icon>
                <span>{{ venue.address }}</span>
              </div>
              <div class="info-item">
                <el-icon>
                  <Clock />
                </el-icon>
                <span>{{ venue.openingHours }}</span>
              </div>
              <div class="venue-footer">
                <div class="info-item">
                  <el-icon>
                    <Phone />
                  </el-icon>
                  <span>{{ venue.phone }}</span>
                </div>
                <el-tag :type="venue.type === '综合体育馆' ? 'primary' : 'success'">
                  {{ venue.type }}
                </el-tag>
              </div>
            </div>
          </el-card>
        </div>
      </el-container>

    </el-container>
  </div>
  <!-- 传递必要的参数给子组件 -->
  <AddVenue v-model:visible="drawer" :title="title" :current-venue="currentVenue" />

  <!-- 新增分配器材组件 -->
  <AssignEquipment v-model:assignVisible="assignVisible" :venue="currentAssignVenue" />
</template>

<script setup lang="ts">
import AddVenue from '@/views/resource/components/AddVenue.vue'
import AssignEquipment from '@/views/resource/components/AssignEquipment.vue';
import { ref } from 'vue';
import { Search, Refresh, Plus, Edit, Delete, Location, Clock, Phone, Bicycle } from '@element-plus/icons-vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import type { Venue, VenueFormData } from '@/types/venue';

const selectValue1 = ref('河北省')
const selectValue2 = ref('')
const selectValue3 = ref('')

const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  title: '',
  source: '',
  status: '',
})

const title = ref('新增场馆');
const drawer = ref(false);
const currentVenue = ref<VenueFormData | null>(null);  // 用于存储当前编辑的场馆数据
const assignVisible = ref(false);
const currentAssignVenue = ref<Venue>();

// 处理新增
const handleAdd = () => {
  title.value = '新增场馆';
  currentVenue.value = {
    id: null,
    name: '',
    address: '',
    openingHours: '',
    description: '',
    phone: '',
    type: '',
    image: '',
    operator: '',
    year: '',
    area: '',
    landArea: '',
    venueArea: '',
    outerArea: '',
    coreFreeArea: '',
    outerFreeCount: 0,
    coreArea: '',
    coreAreaFree: '',
    coreFreeCount: 0,
    seatNum: 0,
    superior: '',
    hasOutdoorArea: '',
    typeDetail: []
  };
  drawer.value = true;
};


// 处理编辑
const handleEdit = (venue: Venue) => {
  title.value = '编辑场馆';
  currentVenue.value = {
    ...venue,
    image: venue.image || 'https://via.placeholder.com/300x200?text=默认图片',
    operator: '',
    year: '',
    area: '',
    landArea: '',
    venueArea: '',
    outerArea: '',
    coreFreeArea: '',
    outerFreeCount: 0,
    coreArea: '',
    coreAreaFree: '',
    coreFreeCount: 0,
    seatNum: 0,
    superior: '',
    hasOutdoorArea: '',
    typeDetail: []
  };
  drawer.value = true;
};

// 处理删除
const handleDelete = (id: number) => {
  ElMessageBox.confirm(
    '确定要删除这个场馆吗？',
    '删除确认',
    {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning',
    }
  ).then(() => {
    venues.value = venues.value.filter(v => v.id !== id);
    ElMessage.success('删除成功');
  }).catch(() => {
    // 取消删除
  });
};

const handleAssign = (venue: Venue) => {
  currentAssignVenue.value = venue; // 存储当前要分配器材的场馆
  assignVisible.value = true; // 打开分配弹窗
};

const handleQuery = () => {
  console.log('搜索')
}

const resetQuery = () => {
  selectValue1.value = ''
  selectValue2.value = ''
  selectValue3.value = ''
  console.log('重置')
}

const options = [
  { value: 'Option1', label: 'Option1' },
  { value: 'Option2', label: 'Option2' },
  { value: 'Option3', label: 'Option3' },
  { value: 'Option4', label: 'Option4' },
  { value: 'Option5', label: 'Option5' },
]

const venues = ref([
  {
    id: 1,
    name: '河北省体育馆',
    address: '石家庄市长安区中山东路338号',
    openingHours: '06:00-22:00',
    description: '河北省体育馆是集体育比赛、文艺演出、健身娱乐于一体的综合性场馆，设有羽毛球馆、游泳馆等。',
    phone: '0311-85918888',
    type: '综合体育馆',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Hebei%20Provincial%20Stadium&sign=ceed1b0920f682ce6fc2bffc64b95ff0'
  },
  {
    id: 2,
    name: '石家庄市人民广场健身区',
    address: '石家庄市长安区中山东路211号',
    openingHours: '全天开放',
    description: '位于人民广场内的户外健身区域，配备各类健身器材，适合各年龄段人群锻炼。',
    phone: '0311-86688888',
    type: '户外健身区',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Hebei%20Provincial%20Stadium&sign=ceed1b0920f682ce6fc2bffc64b95ff0'
  },
  {
    id: 3,
    name: '石家庄体育中心',
    address: '石家庄市裕华区体育南大街',
    openingHours: '08:00-21:00',
    description: '现代化体育中心，设施齐全，环境优美。',
    phone: '0311-87778888',
    type: '综合体育馆',
    image: 'https://via.placeholder.com/300x200?text=石家庄体育中心'
  },
  {
    id: 4,
    name: '长安公园健身区',
    address: '石家庄市长安区建设北大街',
    openingHours: '06:00-22:00',
    description: '公园内的健身区域，环境优美，空气清新。',
    phone: '0311-89998888',
    type: '户外健身区',
    image: 'https://via.placeholder.com/300x200?text=长安公园健身区'
  },
]);
</script>

<style scoped>
.sports-venue-container {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  padding: 10px;
  height: calc(100vh - 238px);
  overflow-y: auto;
}

.venue-card {
  height: 260px;
  width: calc(33.33% - 20px);
  border-radius: 8px;
  overflow: hidden;
}

.venue-image-container {
  position: relative;
  height: 120px;
}

.venue-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.venue-name-overlay {
  position: absolute;
  top: 10px;
  left: 10px;
  color: white;
  font-size: 18px;
  font-weight: bold;
  text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.8);
}

.venue-actions {
  position: absolute;
  bottom: 10px;
  right: 10px;
  display: flex;
  gap: 8px;
}

.action-icon {
  color: white;
  font-size: 18px;
  cursor: pointer;
}

.action-icon:hover {
  color: black;
}

.info-item {
  display: flex;
  align-items: center;
  margin-top: 12px;
  font-size: 14px;
  color: #666;
}

.info-item .el-icon {
  margin-right: 5px;
}

.venue-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  /* margin-top: 12px; */
}
</style>