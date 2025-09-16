<template>
  <div class="login">
    <div class="login-container">
      <div class="login-header">
        <h2 class="title">后台管理系统</h2>
      </div>
      <el-form ref="loginRef" :model="loginForm" :rules="loginRules" class="login-form">
        <el-form-item prop="username" label="账号" class="username-item">
          <el-input v-model="loginForm.username" placeholder="请输入账号">
          </el-input>
        </el-form-item>
        <el-form-item prop="password" label="密码" class="password-item">
          <el-input v-model="loginForm.password" placeholder="请输入密码" @keyup.enter="handleLogin">
          </el-input>
        </el-form-item>
        <el-form-item prop="code" label="验证码">
          <el-input v-model="loginForm.code" placeholder="验证码" style="width: 63%" @keyup.enter="handleLogin">
          </el-input>
          <div class="login-code">
            <img :src="codeUrl" @click="getCode" class="login-code-img" />
          </div>
        </el-form-item>
        <el-checkbox v-model="loginForm.rememberMe" style="margin: 0px 0px 25px 0px">记住密码</el-checkbox>
        <el-form-item style="width: 100%">
          <el-button :loading="loading" type="primary" class="login-button" @click.prevent="handleLogin">
            <span v-if="!loading">登 录</span>
            <span v-else>登 录 中...</span>
          </el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="el-login-footer">
      <span>Copyright © 2025 河北经贸大学</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const loginForm = ref({
  username: '',
  password: '',
  rememberMe: false,
  code: '',
});

const loginRules = ref({
  username: [{ required: true, message: '请输入账号', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  code: [{ required: true, message: '请输入验证码', trigger: 'blur' }],
});

const loading = ref(false);

const handleLogin = () => {
  console.log('handleLogin');
};

const getCode = () => {
  console.log('getCode');
};

const codeUrl = ref('');

</script>

<style lang="scss" scoped>
.login {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-image: url('@/assets/images/login/bgc.jpg');
  background-size: cover;
  background-position: center;
  position: relative;
  overflow: hidden;
}

.login-container {
  width: 420px;
  padding: 40px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  backdrop-filter: blur(8px);
  position: relative;
  z-index: 1;
  border: 1px solid rgba(255, 255, 255, 0.8);
}

.login-header {
  text-align: center;
  margin-bottom: 40px;

  .title {
    font-size: 28px;
    color: #2c3e50;
    margin: 0 0 10px;
    font-weight: 600;
  }

  .subtitle {
    font-size: 16px;
    color: #606266;
    margin: 0;
  }
}

:deep(.username-item .el-form-item__content),
:deep(.password-item .el-form-item__content) {
  margin-left: 14px;
}

.login-form {
  .el-input {
    height: 44px;

    input {
      height: 44px;
      background: #f5f7fa;
      border: none;
      border-radius: 8px;
    }
  }
}

.login-button {
  width: 100%;
  height: 44px;
  border-radius: 8px;
  font-size: 16px;
  background: linear-gradient(90deg, #1677ff 0%, #36a3ff 100%);
  border: none;

  &:hover {
    background: linear-gradient(90deg, #36a3ff 0%, #1677ff 100%);
  }
}

.login-code {
  width: 33%;
  height: 44px;
  float: right;

  img {
    height: 44px;
    border-radius: 8px;
    cursor: pointer;
  }
}

.el-login-footer {
  background-color: #1677ff0e;
  position: fixed;
  bottom: 0;
  width: 100%;
  text-align: center;
  padding: 20px 0;
  color: #606266;
  font-size: 14px;
}
</style>