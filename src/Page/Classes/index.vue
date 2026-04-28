<script setup>
import axios from "axios";
import { ref, onMounted, reactive } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import Alert from "../../components/Alert/index.vue";
const selectCheck = ref([]); // 选中的条数
const posts = ref([]);
const loading = ref(true);
// 控制显示状态
const showAlert = ref(false);
const openAlert = () => {
  showAlert.value = true;
};
const closeAlert = (newData) => {
  showAlert.value = false;
  // 新增数据
  if (newData) posts.value.push(newData);
};
// 输入框
const input = ref("");
// 获取数据接口
const getItems = () => {
  loading.value = true;
  axios
    .get("http://localhost:3000/Coursescheduling")
    .then((res) => {
      // 存数据
      posts.value = res.data;
      error.value = "";
    })
    .catch((error) => {
      error.value = "数据加载异常:" + error.message;
      error.value = []; // 清空表格
    })
    .finally(() => {
      loading.value = false; // 请求结束
    });
};
// 删除数据
const handDelete = (id, item) => {
  ElMessageBox.confirm(`确定永久删除？`, "删除提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then((res) => {
      axios.delete(`http://localhost:3000/user/${id}`);
      posts.value = posts.value.filter((item) => item.id !== id);
      ElMessage({
        type: "success",
        message: "删除成功",
      });
    })
    .catch(() => {
      ElMessage({
        type: "info",
        message: "取消删除",
      });
    });
};
const getTagType = (status) => {
  if (status === "未发布" || status === "未开始") return "warning";
  if (status === "进行中") return "info";
  if (status === "已完成") return "success";
};
const getStatusText = (status) => {
  if (status === "未发布" || status === "未开始") return "未开始";
  if (status === "进行中") return "进行中";
  if (status === "已完成") return "已完成";
};
// 组件挂载后获取数据
onMounted(() => {
  getItems();
});
</script>

<template>
  <div class="Classes">
    <div v-if="loading">加载中....</div>
    <div v-else>
      <div>
        <el-input
          v-model="input"
          style="width: 240px"
          placeholder="Please input"
        />
        <el-button type="primary" @click="openAlert">+新增</el-button>
        <Alert :show="showAlert" @close="closeAlert" />
      </div>
      <el-table
        :data="posts"
        style="width: 100%"
        :selected="selectCheck"
        class="tableList"
      >
        <el-table-column type="selection" />
        <el-table-column label="序号" prop="id" width="150" />
        <el-table-column label="选课任务名称" prop="curricula" width="150" />
        <el-table-column label="学年" prop="Year" width="150" />
        <el-table-column label="学期" prop="Semester" width="150" />
        <el-table-column label="选课对象" prop="Course" width="150" />
        <el-table-column label="选课时间" prop="Time" width="150" />
        <el-table-column label="状态" prop="Status">
          <template #default="scoped">
            <el-tag :type="getTagType(scoped.row.Status)">{{
              getStatusText(scoped.row.Status)
            }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column
          label="操作"
          width="300px"
        >
          <template #default="scoped">
            <el-button type="primary" @click="handDelete(scoped.row.id)"
              >删除</el-button
            >
            <el-button type="primary">修改</el-button>
            <el-button type="primary">删除</el-button>
            <el-button type="primary">发布</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.Classes {
  width: 87vw;
  height: 80vh;
  overflow: auto;
  scrollbar-width: none;
  .tableList {
    background-color: red;
  }
}
</style>
