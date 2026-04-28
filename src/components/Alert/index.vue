<template>
  <div class="Alert">
    <el-dialog
      v-model="visible"
      title="新增"
      width="500"
      :before-close="handleClose"
      :close-on-click-modal="false"
      :append-to-body="true"
    >
      <!-- 新增表单 -->
      <el-form
        ref="ruleFormRef"
        style="max-width: 600px"
        :model="ruleForm"
        status-icon
        :rules="rules"
        label-width="auto"
        class="demo-ruleForm"
      >
        <el-form-item label="管理员" prop="Administrat">
          <el-tree-select
            v-model="ruleForm.Administrat"
            :data="flagStatus"
            :render-after-expand="false"
            :props="{ label: 'Administrat', value: 'Administrat' }"
            placeholder="请选择级别"
          />
        </el-form-item>
        <el-form-item label="姓名" prop="username">
          <el-input v-model="ruleForm.username" type="username" />
        </el-form-item>
        <el-form-item label="年龄" prop="age">
          <el-input v-model.number="ruleForm.age" type="number" />
        </el-form-item>
        <el-form-item label="状态" prop="flag">
          <el-switch
            v-model="ruleForm.flag"
            active-text="启用"
            inactive-text="禁用"
            :active-value="true"
            :inactive-value="false"
          />
        </el-form-item>
      </el-form>
      <!-- 关闭/打开 -->
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="handcancle">Cancel</el-button>
          <el-button type="primary" @click="submitForm()"> Confirm </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<script setup>
import { ref, watch, reactive, onMounted } from "vue";
import { ElMessageBox, ElMessage } from "element-plus";
import axios from "axios";
const emit = defineEmits(["close"]);
const ruleFormRef = ref(null);
const flagStatus = ref([]);
onMounted(() => {
  flags();
});
// 获取状态接口
const flags = () => {
  axios.get("http://localhost:3000/flagSelect").then((res) => {
    // 存储
    flagStatus.value = res.data;
    console.log(flagStatus.value);
  });
};
// 弹框传参
const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
});
const visible = ref(props.show);

watch(
  () => props.show,
  (newVal) => {
    visible.value = newVal;
    if (newVal) ruleFormRef.value?.resetFields();
  }
);
// 关闭弹框
const handleClose = (done) => {
  ElMessageBox.confirm("Are you sure to close this dialog?")
    .then(() => {
      done();
    })
    .catch(() => {
      // catch error
    });
};
// 表单
const validatePass = (rule, value, callback) => {
  if (value === "") {
    callback(new Error("Please select a level"));
  } else {
    callback();
  }
};
const validatePass2 = (rule, value, callback) => {
  if (value === "") {
    callback(new Error("Please input the name"));
  } else {
    callback();
  }
};
// 关闭弹框
const handcancle = () => {
  visible.value = false;
  emit("close");
};
// 弹框表单
const ruleForm = reactive({
  Administrat: undefined,
  username: "",
  flag: false,
  age: "",
});
// 非空校验
const rules = reactive({
  Administrat: [{ required: true, validator: validatePass, trigger: "change" }],
  username: [{ required: true, validator: validatePass2, trigger: "blur" }],
  flag: [
    { required: true, message: "Please select status", trigger: "change" },
    { type: "boolean", message: "flag must be a boolean", trigger: "change" },
  ],
  age: [{ required: true, trigger: "change" }],
});
// 确定提交
const submitForm = (item, name) => {
  if (!ruleFormRef.value) return;
  ruleFormRef.value.validate((valid) => {
    if (valid) {
      ElMessage.success("Add successfully!");
      axios.post("http://localhost:3000/user", ruleForm).then((res) => {
        const newData = res.data;
        emit("close", newData);
        visible.value = false;
        ruleForm.value.resetFields();
      });
    } else {
      ElMessage.error("Please fill in all required fields");
      return false;
    }
  });
};
</script>

<style lang="scss" scoped></style>
