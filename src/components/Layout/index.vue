<template>
  <el-container style="height: 100vh">
    <!-- 左侧菜单栏 -->
    <el-aside width="150px" style="background-color: #2e3b4e">
      <el-menu
        default-active="/home"
        class="el-menu-vertical-demo"
        background-color="#2e3b4e"
        text-color="#fff"
        active-text-color="#ffd04b"
        router
      >
        <!-- 主页 -->
        <el-menu-item index="/home">首页</el-menu-item>
        <!-- 走班排课 -->
        <el-menu-item index="/classes">走班排课</el-menu-item>
        <!-- 备课管理 -->
        <el-menu-item index="/Preparelessons">备课管理</el-menu-item>
        <!-- 作业管理 -->
        <el-menu-item index="/Job">作业管理</el-menu-item>
        <!-- 资源管理 -->
        <el-menu-item index="/Resource">资源管理</el-menu-item>
        <!-- 配置管理 -->
        <el-menu-item index="/Configuration">配置管理</el-menu-item>
        <!-- 教务管理子菜单 -->
        <el-sub-menu index="/edu">
          <template #title>
            <el-icon><Location /></el-icon>
            <span>教务管理</span>
          </template>
          <el-menu-item index="/edu/grade">班级管理</el-menu-item>
          <el-menu-item index="/edu/maintain">基础信息维护</el-menu-item>
          <el-menu-item index="/edu/student">学生管理</el-menu-item>
          <el-menu-item index="/edu/teacher">教师管理</el-menu-item>
        </el-sub-menu>
        <!-- 系统管理 -->
        <el-menu-item index="/set">系统管理</el-menu-item>
        <el-menu-item index="/school-screen">学校大屏大屏1</el-menu-item>
        <el-menu-item index="/screen-city">大屏2</el-menu-item>
      </el-menu>
    </el-aside>

    <!-- 主内容区域 -->
    <el-container>
      <el-header style="text-align: right; font-size: 12px">
        <el-dropdown>
          <i class="el-icon-setting" style="margin-right: 15px"></i>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
        <span @click="removeLogin()">退出登录</span>
        <span>欢迎回来</span>
      </el-header>
      <el-main>
        <!-- 业务页面的挂载点：所有子路由页面都会渲染在这里 -->
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import {
  House,
  Menu as IconMenu,
  Location,
  Setting,
} from "@element-plus/icons-vue";
import { useRoute } from "vue-router";
import router from "../Router";
const route = useRoute();
const currentRoutePath = route.path;
const handleOpen = (key, keyPath) => {
  console.log(key, keyPath);
};
const handleClose = (key, keyPath) => {
  console.log(key, keyPath);
};
const removeLogin = () => {
  localStorage.removeItem("token");
  router.push("/login");
};
</script>
<style scoped></style>
