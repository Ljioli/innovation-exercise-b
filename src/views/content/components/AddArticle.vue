<template>
  <el-dialog v-model="articleVisible" :title="title" width="80%" align-center
    @update:model-value="$emit('update:visible', $event)" append-to-body style="height: 600px;overflow-y: auto;">
    <el-form :model="form" :rules="rules" ref="formRef">
      <el-form-item label="文章类型" prop="type">
        <el-select v-model="form.type" placeholder="请选择文章类型">
          <el-option label="时政新闻" value="1"></el-option>
          <el-option label="热门赛事" value="2"></el-option>
          <el-option label="政策法规" value="3"></el-option>
          <el-option label="通知公告" value="4"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="文章标题" prop="title">
        <el-input v-model="form.title" placeholder="请输入文章标题" />
      </el-form-item>
      <el-form-item label="文章来源" prop="source">
        <el-input v-model="form.source" placeholder="请输入文章来源" />
      </el-form-item>
      <!-- 上传封面图片 -->
      <el-form-item label="文章封面" prop="cover" v-if="form.type == '1' || form.type == '2'">
        <FileUpload v-model="fileList" :limit="1" />
      </el-form-item>

      <el-form-item label="文章内容" prop="content">
        <MdEditor v-model="form.content" @onSave="codeSave" style="height: 400px;">
        </MdEditor>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定 </el-button>
        <el-button @click="cancelForm">取 消</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, defineProps, defineEmits, computed } from 'vue'
import FileUpload from '@/components/FileUpload.vue'
import type { FormInstance, UploadUserFile } from 'element-plus'
import { ElMessage } from 'element-plus'
import { MdEditor } from 'md-editor-v3';
import 'md-editor-v3/lib/style.css';
import type { PropType } from 'vue'
interface News {
  title: string
  source: string
  createTime: string
  publishTime: string
  status: string
  id: number
  type: string,
  cover: string
}

const props = defineProps({
  visible: Boolean,
  title: String,
  totalType: Number,

  initialArticle: {
    type: Object as PropType<News | null>,
    default: null
  }
})

const emit = defineEmits(['update:visible', 'submit'])

// 直接监听并触发事件
const articleVisible = computed({
  get: () => props.visible, // 获取父组件传递的 visible 值
  set: (val) => emit('update:visible', val), // 修改时通知父组件
})

// 定义表单数据和校验规则
const form = ref({
  title: '',
  content: '',
  type: '',
  source: '',
  cover: '',
  id: undefined,
  createTime: '',
  publishTime: '',
  status: '',

})
const rules = ref({
  title: [{ required: true, message: '请输入文章标题', trigger: 'blur' }],
  content: [{ required: true, message: '请输入文章内容', trigger: 'blur' }],
  type: [{ required: true, message: '请选择文章类型', trigger: 'blur' }],
  source: [{ required: true, message: '请输入文章来源', trigger: 'blur' }],
  cover: [{ required: true, message: '请上传文章封面', trigger: 'blur' }],
})

const fileList = ref<UploadUserFile[]>([])
// 重置表单
const resetForm = () => {
  form.value = {
    id: undefined,
    createTime: '',
    publishTime: '',
    status: '',
    title: '',
    content: '',
    type: '',
    source: '',
    cover: '',
  }
  fileList.value = []
}
// 提交表单
const submitForm = async () => {
  try {
    await formRef.value?.validate()
    if (!form.value.id) {
      form.value.createTime = new Date().toISOString().split('T')[0]
      form.value.status = '1' // 默认为草稿状态
    }
    emit('submit', form.value) // 提交数据给父组件
    resetForm()
    articleVisible.value = false // 关闭弹窗
  } catch (error) {
    console.log('表单验证失败', error)
  }
}

// 保存方法
const codeSave = (content: string) => {
  // 更新表单数据
  form.value.content = content;
  ElMessage.success('内容已保存');
};

const formRef = ref<FormInstance>()

const cancelForm = () => {
  resetForm()
  articleVisible.value = false
}
</script>

<style scoped>
.isHidden :deep(.el-upload--picture-card) {
  display: none;
}
</style>