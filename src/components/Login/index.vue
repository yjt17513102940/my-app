<template>
  <!-- 登录页面外层容器，用于样式布局 -->
  <div class="login-container">
    <!-- 登录卡片 -->
    <div class="login-card">
      <!-- 登录标题 -->
      <div class="login-title">学校管理系统登录</div>
      <!-- 监听表单提交事件，prevent阻止默认提交行为，触发handleLogin方法 -->
      <el-form
        :model="loginForm"
        @submit.prevent="handleLogin"
        class="login-form"
      >
        <!-- 表单项：用户名 -->
        <el-form-item label="用户名" prop="username">
          <!-- v-model="loginForm.username"：双向绑定用户名输入值到loginForm.username -->
          <el-input
            v-model="loginForm.username"
            placeholder="请输入用户名"
            size="large"
            prefix-icon="User"
          ></el-input>
        </el-form-item>
        <!-- 表单项：密码 -->
        <el-form-item label="密码" prop="password">
          <!-- 双向绑定密码输入值到loginForm.password-->
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            size="large"
            prefix-icon="Lock"
            show-password
          ></el-input>
        </el-form-item>
        <!-- 表单项：登录按钮 -->
        <el-form-item class="login-btn-item">
          <!-- 点击按钮触发登录逻辑方法handleLogin -->
          <el-button class="login_register" @click="toRegister" type="primary">去注册</el-button>
          <el-button
            type="primary"
            @click="handleLogin"
            size="large"
            class="login-btn"
          >
            登录
          </el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup>
// 1. 导入Vue3的响应式数据创建方法ref
import { ref } from "vue";
// 2. 导入Vue Router的路由实例获取方法，用于页面跳转
import { useRouter } from "vue-router";
// 3. 导入Element Plus的消息提示组件，用于登录成功/失败的提示
import { ElMessage } from "element-plus";
// 获取axios
import request from "../../utils/request";
// 4. 获取路由实例对象，后续用于跳转页面
const router = useRouter();

// 5. 创建响应式的表单数据对象，存储用户名和密码
// ref用于创建基本类型/简单对象的响应式数据，修改时需要通过.value访问
const loginForm = ref({
  username: "", // 用户名初始值为空
  password: "", // 密码初始值为空
});

// 6. 定义登录核心逻辑方法
const handleLogin = async () => {
  // 解构赋值
  const { username, password } = loginForm.value;
  //   校验必填项
  if (!username || !password) {
    ElMessage.error("请完善信息");
  }
  try {
    // 发送get请求，获取json用户注册信息
    const users = await request.get("/register");
    // 匹配用户，必须与注册时一致
    const targetUser = users.find(
      (item) => item.username === username && item.password === password,
    );
    if (!targetUser) {
      ElMessage.error("用户名或密码错误");
      return;
    }
    localStorage.setItem("token", "user_token" + username);
    // 登录成功
    ElMessage.success("登录成功");
    // 跳转layout页
    router.push("/home");
  } catch (error) {
    ElMessage.error("登录失败" + error.message);
  }
};
// 去注册
let toRegister = () => {
  router.push("/register");
};
</script>

<style scoped>
/* 登录页面外层容器 - 全屏居中 */
.login-container {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  justify-content: center;
  align-items: center;
}

/* 登录卡片 - 白色背景、圆角、阴影 */
.login-card {
  width: 400px;
  padding: 40px;
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  box-sizing: border-box;
}

/* 登录标题样式 */
.login-title {
  font-size: 24px;
  font-weight: 600;
  color: #303133;
  text-align: center;
  margin-bottom: 30px;
  letter-spacing: 1px;
}

/* 登录表单样式 */
.login-form {
  width: 100%;
}

/* 表单项统一间距 */
:deep(.el-form-item) {
  margin-bottom: 20px;
}

/* 标签文字样式 */
:deep(.el-form-item__label) {
  font-size: 14px;
  color: #606266;
  font-weight: 500;
}

/* 登录按钮容器 */
.login-btn-item {
  margin-bottom: 0;
}

/* 登录按钮样式 */
.login-btn {
  width: 65%;
  height: 48px;
  font-size: 16px;
  font-weight: 500;
  border-radius: 8px;
  background-color: #409eff;
  border: none;
}
.login_register{
  width: 30%;
  height: 48px;
  font-size: 16px;
  font-weight: 500;
  background-color: #ffffff;
  color: skyblue;
  border-radius: 8px;
}
/* 按钮hover效果增强 */
:deep(.login-btn:hover) {
  background-color: #66b1ff;
}

/* 适配小屏幕 */
@media (max-width: 450px) {
  .login-card {
    width: 90%;
    padding: 30px 20px;
  }
}
</style>
