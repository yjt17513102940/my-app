<template>
  <div class="register-page">
    <div class="register-card">
      <div class="register-header">
        <h2 class="register-title">用户注册</h2>
        <p class="register-desc">填写以下信息完成注册</p>
      </div>

      <el-form @submit.prevent="" label-width="80px" class="register-form">
        <el-form-item label="用户名">
          <el-input
            v-model="registerForm.username"
            @blur="checkUsername"
            placeholder="请输入用户名"
            class="form-input"
            prefix-icon="User"
          >
          </el-input>
          <span v-if="usernameTip" class="username-tip">{{ usernameTip }}</span>
        </el-form-item>

        <el-form-item label="密码">
          <el-input
            v-model="registerForm.password"
            type="password"
            placeholder="请输入密码"
            class="form-input"
            prefix-icon="Lock"
          >
          </el-input>
        </el-form-item>

        <el-form-item label="验证码">
          <el-row :gutter="10">
            <el-col :span="16">
              <el-input
                v-model="registerForm.code"
                placeholder="请输入验证码"
                class="form-input"
                prefix-icon="VerificationCode"
              >
              </el-input>
            </el-col>
            <el-col :span="8">
              <el-button
                type="primary"
                :disabled="codeDisabled"
                @click="getCode"
                class="code-btn"
                >{{ codeText }}</el-button
              >
            </el-col>
          </el-row>
        </el-form-item>

        <el-form-item class="btn-group">
          <el-button type="primary" @click="handRegister" class="register-btn"
            >注册</el-button
          >
          <el-button @click="toLogin" class="back-btn">返回登录</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { ElMessage } from "element-plus";
// 修正：导入正确的图标名称
// import { User, Lock, VerificationCode } from "@element-plus/icons-vue";
import request from "../../utils/request";

const router = useRouter();
const registerForm = ref({
  username: "",
  password: "",
  code: "",
});
const codeDisabled = ref(false);
const codeText = ref("获取验证码");
const usernameTip = ref("");

const checkUsername = async () => {
  if (!registerForm.value.username) return;
  try {
    const res = await request.get("/register");
    const hasUser = res.some(
      (item) => item.username === registerForm.value.username,
    );
    if (hasUser) {
      usernameTip.value = "该用户名已存在";
    } else {
      usernameTip.value = "用户名可用";
    }
  } catch (error) {
    ElMessage.error("检查用户名失败：" + error.message);
  }
};
const checkUserPwd = async () => {
  if (!registerForm.value.username || !registerForm.value.password)
    return false;
  try {
    const res = await request.get("/register");
    
    // 检测用户名和密码是否一致
    const hasDuplicate = res.some(
      (item) =>
        item.username === registerForm.value.username &&
        item.password === registerForm.value.password,
    );
    return hasDuplicate;
  } catch (error) {
    ElMessage.error("注册失败", +error.message);
    return true;
  }
};
const getCode = () => {
  if (!registerForm.value.username) {
    ElMessage.warning("请先输入用户名");
    return;
  }
  const randomCode = Math.floor(1000 + Math.random() * 9000).toString();
  ElMessage.success("验证码已发送：" + randomCode);
  registerForm.value.code = randomCode;

  let count = 60;
  codeDisabled.value = true;
  codeText.value = `${count}秒后重新获取`;

  const timer = setInterval(() => {
    count--;
    codeText.value = `${count}秒后重新获取`;
    if (count <= 0) {
      clearInterval(timer);
      codeDisabled.value = false;
      codeText.value = "获取验证码";
    }
  }, 1000);
};

const handRegister = async () => {
  const { username, password, code } = registerForm.value;
  if (!username || !password || !code) {
    ElMessage.error("请完善信息");
    return;
  }
  // 用户名已存在直接阻断
  if (usernameTip.value === "该用户名已存在") {
    ElMessage.error("用户名已注册，请更换");
    return;
  }
  if (usernameTip.value === "") {
    ElMessage.warning("请正确输入用户名");
    return;
  }
  const isDuplicate = await checkUserPwd();
  if (isDuplicate) {
    ElMessage.error("用户名和密码已存在，可直接登录");
    return;
  }
  // 验证码校验
  if (code.length !== 4) {
    ElMessage.error("请输入4位数验证码");
    return;
  }
  try {
    await request.post("/register", {
      username,
      password,
      code,
    });
    ElMessage.success("注册成功，请登录");
    router.push("/login");
    registerForm.value = { username: "", password: "", code: "" };
    usernameTip.value = "";
  } catch (error) {
    ElMessage.error("注册失败：" + error.message);
  }
};

const toLogin = () => {
  router.push("/login");
};
</script>

<style lang="scss" scoped>
// 样式部分不变，保留之前的美化样式
.register-page {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  box-sizing: border-box;
}

.register-card {
  width: 100%;
  max-width: 450px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  padding: 40px 30px;
  box-sizing: border-box;

  .register-header {
    text-align: center;
    margin-bottom: 30px;

    .register-title {
      font-size: 24px;
      color: #303133;
      margin: 0 0 8px 0;
      font-weight: 600;
    }

    .register-desc {
      font-size: 14px;
      color: #909399;
      margin: 0;
    }
  }

  .register-form {
    .form-input {
      width: 100%;
      height: 44px;
      border-radius: 8px;
      --el-input-border-color: #e5e7eb;
      --el-input-hover-border-color: #667eea;
      --el-input-focus-border-color: #667eea;

      &:hover {
        box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.1);
      }
    }

    .username-tip {
      font-size: 12px;
      margin-left: 8px;
      line-height: 20px;
      &[style*="该用户名已存在"] {
        color: #f56c6c;
      }
      &[style*="用户名可用"] {
        color: #67c23a;
      }
    }

    .code-btn {
      width: 100%;
      height: 44px;
      border-radius: 8px;
      background: #667eea;
      border: none;
      &:disabled {
        background: #c0c4cc;
        color: #fff;
      }
    }

    .btn-group {
      margin-top: 20px;
      display: flex;
      gap: 12px;

      .register-btn {
        flex: 1;
        height: 44px;
        border-radius: 8px;
        background: #667eea;
        border: none;
        font-size: 16px;
        font-weight: 500;
        transition: all 0.3s ease;

        &:hover {
          background: #5567d0;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
        }
      }

      .back-btn {
        flex: 1;
        height: 44px;
        border-radius: 8px;
        border: 1px solid #e5e7eb;
        color: #303133;
        transition: all 0.3s ease;

        &:hover {
          border-color: #667eea;
          color: #667eea;
          transform: translateY(-2px);
        }
      }
    }
  }
}

@media (max-width: 480px) {
  .register-card {
    padding: 30px 20px;
  }

  .register-header .register-title {
    font-size: 20px;
  }

  .btn-group {
    flex-direction: column !important;
  }
}
</style>
