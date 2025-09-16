<template>
  <el-upload 
    list-type="picture-card" 
    :limit="limit" 
    :auto-upload="autoUpload" 
    :file-list="fileList"
    :on-preview="handlePictureCardPreview" 
    :on-change="handleFileChange" 
    :on-remove="handleRemove"
    :class="fileList.length >= limit ? 'isHidden' : ''"
    :accept="accept"
  >
    <el-icon v-if="fileList.length < limit">
      <Plus />
    </el-icon>
  </el-upload>
  <el-dialog v-model="dialogVisible">
    <img :src="dialogImageUrl" alt="Preview Image" style="width: 100%" />
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, defineProps, defineEmits, watch } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import type { UploadFile, UploadProps,UploadUserFile } from 'element-plus'
import type { PropType } from 'vue'

// 定义组件属性
const props = defineProps({
  // 文件列表（双向绑定）
  modelValue: {
    type: Array as PropType<UploadUserFile[]>,
    default: () => []
  },
  // 最大上传数量
  limit: {
    type: Number,
    default: 1
  },
  // 是否自动上传
  autoUpload: {
    type: Boolean,
    default: false
  },
  // 可接受的文件类型
  accept: {
    type: String,
    default: 'image/*'
  }
})

// 定义组件事件
const emit = defineEmits([
  'update:modelValue', // 用于v-model双向绑定
  'fileChange',       // 文件变化时触发
  'fileRemove',       // 文件移除时触发
  'filePreview'       // 文件预览时触发
])

// 内部文件列表状态
const fileList = ref<UploadUserFile[]>([...props.modelValue])

// 监听外部文件列表变化
watch(
  () => props.modelValue,
  (newVal) => {
    fileList.value = [...newVal]
  },
  { deep: true }
)

// 图片预览相关
const dialogImageUrl = ref('')
const dialogVisible = ref(false)

// 图片预览
const handlePictureCardPreview: UploadProps['onPreview'] = (file: UploadFile) => {
  dialogImageUrl.value = file.url!
  dialogVisible.value = true
  emit('filePreview', file)
}

// 文件变化处理
const handleFileChange: UploadProps['onChange'] = (uploadFile, uploadFiles) => {
  fileList.value = uploadFiles
  emit('update:modelValue', uploadFiles)
  emit('fileChange', uploadFiles, uploadFile)
}

// 文件移除处理
const handleRemove: UploadProps['onRemove'] = (uploadFile, uploadFiles) => {
  fileList.value = uploadFiles
  emit('update:modelValue', uploadFiles)
  emit('fileRemove', uploadFiles, uploadFile)
}
</script>

<style scoped>
.isHidden :deep(.el-upload--picture-card) {
  display: none;
}
</style>
