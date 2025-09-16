<template>
  <el-drawer 
    :title="title" 
    v-model="drawer" 
    :before-close="handleDialogClose" 
    size="60%"
    :destroy-on-close="true"
  >
    <el-form 
      ref="venueForm" 
      :model="formData" 
      :rules="formRules" 
      label-width="100px"
      class="venue-form"
    >
      <el-form-item label="场馆名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入场馆名称" style="width: 100%"></el-input>
      </el-form-item>

      <el-form-item label="场馆地址" prop="address">
        <el-input v-model="formData.address" placeholder="请输入场馆地址" style="width: 100%"></el-input>
      </el-form-item>

      <el-form-item label="开放时间" prop="openingHours">
        <el-input v-model="formData.openingHours" placeholder="请输入开放时间" style="width: 100%"></el-input>
      </el-form-item>

      <el-form-item label="联系电话" prop="phone">
        <el-input v-model="formData.phone" placeholder="请输入联系电话" style="width: 100%"></el-input>
      </el-form-item>

      <el-form-item label="场馆类型" prop="type">
        <el-select v-model="formData.type" placeholder="请选择场馆类型" style="width: 100%">
          <el-option label="综合体育馆" value="综合体育馆"></el-option>
          <el-option label="游泳馆" value="游泳馆"></el-option>
          <el-option label="体育场" value="体育场"></el-option>
          <el-option label="健身中心" value="健身中心"></el-option>
          <el-option label="球类馆" value="球类馆"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item label="场馆描述" prop="description">
        <el-button type="primary" @click="innerDrawer = true">填写场馆基本信息</el-button>
        
        <!-- 内抽屉表单 -->
        <el-drawer 
          v-model="innerDrawer" 
          title="场馆基本信息" 
          :append-to-body="true" 
          :before-close="handleInnerClose"
          size="50%"
        >
          <el-form 
            ref="innerForm" 
            :model="formData" 
            :rules="formRules" 
            class="inner-form"
          >
            <el-form-item label="运营单位" prop="operator">
              <el-input v-model="formData.operator" placeholder="请输入运营单位"></el-input>
            </el-form-item>

            <el-form-item label="建成年份" prop="year">
              <el-input v-model="formData.year" placeholder="请输入建成成年年份"></el-input>
            </el-form-item>

            <el-form-item label="建筑面积(㎡)" prop="area">
              <el-input v-model="formData.area" placeholder="请输入建筑面积"></el-input>
            </el-form-item>

            <el-form-item label="用地面积(㎡)" prop="landArea">
              <el-input v-model="formData.landArea" placeholder="请输入用地面积"></el-input>  
            </el-form-item>

            <el-form-item label="场地面积(㎡)" prop="venueArea">
              <el-input v-model="formData.venueArea" placeholder="请输入场地面积"></el-input>
            </el-form-item>

            <el-form-item label="场馆外围场地面积(㎡)" prop="outerArea">
              <el-input v-model="formData.outerArea" placeholder="请输入场馆外围场地面积"></el-input>
            </el-form-item>

            <el-form-item label="外围免费开放面积(㎡)" prop="coreFreeArea">
              <el-input v-model="formData.coreFreeArea" placeholder="请输入外围免费开放面积"></el-input>
            </el-form-item>

            <el-form-item label="外围免费开放场地片数" prop="outerFreeCount">
              <el-input v-model.number="formData.outerFreeCount" placeholder="请输入外围免费开放场地片数"></el-input>
            </el-form-item>

            <el-form-item label="核心区场地面积(㎡)" prop="coreArea">
              <el-input v-model="formData.coreArea" placeholder="请输入核心区场地面积"></el-input>
            </el-form-item>

            <el-form-item label="核心区免费开放面积(㎡)" prop="coreAreaFree">
              <el-input v-model="formData.coreAreaFree" placeholder="请输入核心区免费开放面积"></el-input>  
            </el-form-item>

            <el-form-item label="核心区免费开放场地片数" prop="coreFreeCount">
              <el-input v-model.number="formData.coreFreeCount" placeholder="请输入核心区免费开放场地片数"></el-input>
            </el-form-item>

            <el-form-item label="固定座位数(座)" prop="seatNum">
              <el-input v-model.number="formData.seatNum" placeholder="请输入固定座位数"></el-input>
            </el-form-item>

            <el-form-item label="上级主管单位" prop="superior">
              <el-input v-model="formData.superior" placeholder="请输入上级主管单位"></el-input>
            </el-form-item>

            <el-form-item label="是否有户外区域" prop="hasOutdoorArea">
              <el-select v-model="formData.hasOutdoorArea" placeholder="请选择是否有户外区域">
                <el-option label="是" value="是"></el-option>
                <el-option label="否" value="否"></el-option>
              </el-select>
            </el-form-item>

            <el-form-item 
              label="户外健身器材类型" 
              prop="typeDetail"
              v-if="formData.hasOutdoorArea === '是'"
            >
              <el-input-tag 
                v-model="formData.typeDetail" 
                placeholder="请输入器材类型并按回车添加"
              ></el-input-tag>
              <div class="form-hint">至少输入一个器材类型</div>
            </el-form-item>
          </el-form>

          <template #footer>
            <el-button @click="innerDrawer = false">取消</el-button>
            <el-button type="primary" @click="handleInnerConfirm">确定</el-button>
          </template>
        </el-drawer>
      </el-form-item>

      <el-form-item label="场馆图片" prop="image">
        <FileUpload
          v-model="fileList"
        />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="handleDialogClose">取消</el-button>
      <el-button type="primary" @click="handleSave">保存</el-button>
    </template>
  </el-drawer>
</template>

<script lang="ts" setup>
import { ref, reactive, watch } from 'vue'
import FileUpload from '@/components/FileUpload.vue'
import type { FormInstance, UploadFile } from 'element-plus'
import type { VenueFormData } from '@/types/venue';

// 表单引用
const venueForm = ref<FormInstance | null>(null)
const innerForm = ref<FormInstance | null>(null)

// 定义组件参数
const props = defineProps({
  visible: Boolean,
  title: String,
  currentVenue: {
    type: Object as () => VenueFormData | null,
    default: null
  }
})

// 定义事件
const emit = defineEmits(['update:visible', 'save'])

// 抽屉状态控制
const drawer = ref(false)
const innerDrawer = ref(false) // 内抽屉状态
const fileList = ref<UploadFile[]>([]) // 图片上传列表

// 表单数据
const formData: VenueFormData = reactive({
  id: null,
  name: '',
  address: '',
  openingHours: '',
  phone: '',
  type: '',
  description: '',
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
})

// 表单验证规则
const formRules = reactive({
  name: [
    { required: true, message: '请输入场馆名称', trigger: 'blur' },
    { min: 2, max: 50, message: '场馆名称长度在 2 到 50 个字符之间', trigger: 'blur' }
  ],
  address: [
    { required: true, message: '请输入场馆地址', trigger: 'blur' }
  ],
  openingHours: [
    { required: true, message: '请输入开放时间', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入联系电话', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$|^0\d{2,3}-\d{7,8}$/, message: '请输入正确的电话号码格式', trigger: 'blur' }
  ],
  type: [
    { required: true, message: '请选择场馆类型', trigger: 'change' }
  ],
  description: [
    { required: true, message: '请点击按钮填写场馆基本信息', trigger: 'change' }
  ],
  image: [
    { required: true, message: '请上传场馆图片', trigger: 'change' }
  ],
  operator: [
    { required: true, message: '请输入运营单位', trigger: 'blur' }
  ],
  year: [
    { required: true, message: '请输入建成年份', trigger: 'blur' },
    { pattern: /^\d{4}$/, message: '请输入4位有效年份', trigger: 'blur' }
  ],
  area: [
    { required: true, message: '请输入建筑面积', trigger: 'blur' },
    { pattern: /^\d+(\.\d+)?$/, message: '请输入有效的面积数值', trigger: 'blur' }
  ],
  landArea: [
    { required: true, message: '请输入用地面积', trigger: 'blur' },
    { pattern: /^\d+(\.\d+)?$/, message: '请输入有效的面积数值', trigger: 'blur' }
  ],
  venueArea: [
    { required: true, message: '请输入场地面积', trigger: 'blur' },
    { pattern: /^\d+(\.\d+)?$/, message: '请输入有效的面积数值', trigger: 'blur' }
  ],
  outerArea: [
    { required: true, message: '请输入场馆外围场地面积', trigger: 'blur' },
    { pattern: /^\d+(\.\d+)?$/, message: '请输入有效的面积数值', trigger: 'blur' }
  ],
  coreFreeArea: [
    { required: true, message: '请输入外围免费开放面积', trigger: 'blur' },
    { pattern: /^\d+(\.\d+)?$/, message: '请输入有效的面积数值', trigger: 'blur' }
  ],
  outerFreeCount: [
    { required: true, message: '请输入外围免费开放场地片数', trigger: 'blur' },
    { type: 'number', min: 0, message: '请输入非负整数', trigger: 'blur' }
  ],
  coreArea: [
    { required: true, message: '请输入核心区场地面积', trigger: 'blur' },
    { pattern: /^\d+(\.\d+)?$/, message: '请输入有效的面积数值', trigger: 'blur' }
  ],
  coreAreaFree: [
    { required: true, message: '请输入核心区免费开放面积', trigger: 'blur' },
    { pattern: /^\d+(\.\d+)?$/, message: '请输入有效的面积数值', trigger: 'blur' }
  ],
  coreFreeCount: [
    { required: true, message: '请输入核心区免费开放场地片数', trigger: 'blur' },
    { type: 'number', min: 0, message: '请输入非负整数', trigger: 'blur' }
  ],
  seatNum: [
    { required: true, message: '请输入固定座位数', trigger: 'blur' },
    { type: 'number', min: 0, message: '请输入非负整数', trigger: 'blur' }
  ],
  superior: [
    { required: true, message: '请输入上级主管单位', trigger: 'blur' }
  ],
  hasOutdoorArea: [
    { required: true, message: '请选择是否有户外区域', trigger: 'change' }
  ],
  typeDetail: [
    { required: true, message: '请输入户外健身器材类型', trigger: 'change' },
    { min: 1, message: '至少输入一个器材类型', trigger: 'change' }
  ]
})

// 监听外部visible变化，同步到内部drawer
watch(() => props.visible, (newVal) => {
  drawer.value = newVal
})

// 监听当前编辑数据变化，填充表单
watch(() => props.currentVenue, (newVal) => {
  if (newVal) {
    // 编辑状态：填充表单数据
    Object.assign(formData, newVal)
  } else if (props.visible) {
    // 新增状态：重置表单
    resetForm()
  }
}, { immediate: true })

// 重置表单
const resetForm = () => {
  // 重置表单数据
  Object.assign(formData, {
    id: null,
    name: '',
    address: '',
    openingHours: '',
    phone: '',
    type: '',
    description: '',
    image: '',
    operator: '',
    year: '',
    area: '',
    landArea: '',
    changdiArea: '',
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
  })
  
  // 清空图片列表
  fileList.value = []
  
  // 重置表单验证状态
  if (venueForm.value) {
    venueForm.value.resetFields()
  }
  if (innerForm.value) {
    innerForm.value.resetFields()
  }
}



// 内抽屉关闭确认
const handleInnerClose = (done: () => void) => {
  ElMessageBox.confirm('确定要关闭吗？未保存的内容将丢失', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => done())
    .catch(() => {})
}

// 内抽屉确认
const handleInnerConfirm = () => {
  if (!innerForm.value) {
    ElMessage.error('表单初始化失败，请重试')
    return
  }

  innerForm.value.validate((valid: boolean) => {
    if (valid) {
      formData.description = '场馆基本信息已完善'
      innerDrawer.value = false
      ElMessage.success('场馆基本信息已保存')
    } else {
      ElMessage.error('请完善所有必填的场馆基本信息')
    }
  })
}

// 外部抽屉关闭处理
const handleDialogClose = () => {
  ElMessageBox.confirm('确定要取消吗？未保存的内容将丢失', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      emit('update:visible', false)
    })
    .catch(() => {})
}

// 保存表单
const handleSave = () => {
  // 先校验内部表单
  if (!innerForm.value) {
    ElMessage.error('表单初始化失败，请重试')
    return
  }

  innerForm.value.validate((innerValid: boolean) => {
    if (!innerValid) {
      ElMessage.error('请先完善场馆基本信息')
      innerDrawer.value = true
      return
    }

    // 再校验外部表单
    if (!venueForm.value) {
      ElMessage.error('表单初始化失败，请重试')
      return
    }

    venueForm.value.validate((valid: boolean) => {
      if (valid) {
        emit('save', { ...formData })
        ElMessage.success(`${formData.id ? '编辑' : '新增'}场馆成功`)
        emit('update:visible', false)
      } else {
        ElMessage.error('请完善所有必填的表单信息')
      }
    })
  })
}
</script>

<style scoped>
.preview-image {
  margin-top: 10px;
}

.preview-img {
  width: 200px;
  height: 150px;
  object-fit: cover;
  border-radius: 4px;
}

.description-preview {
  margin-top: 10px;
  color: #666;
  font-size: 14px;
  padding: 5px;
  border: 1px dashed #ccc;
  border-radius: 4px;
}
</style>
