import { createRouter, createWebHistory } from "vue-router";
// 引入登录组件
const Login = () => import("../../components/Login/index.vue");
// 注册组件
const Register = () => import("../../components/Register/index.vue");
// 核心组件
const Layout = () => import("../Layout/index.vue");
// 引入页面组件
const Home = () => import("../../Page/Home/index.vue");
// 教务管理/班级管理
const Grade = () => import("../../Page/Educational/Grade/index.vue");
// 教务管理/基础信息维护
const Maintain = () => import("../../Page/Educational/Maintain/index.vue");
// 教务管理/学生管理
const Student = () => import("../../Page/Educational/Student/index.vue");
// 教务管理/教师管理
const Teacher = () => import("../../Page/Educational/Teacher/index.vue");
// 走班排课
const Classes = () => import("../../Page/Classes/index.vue");
// 备课管理
const Preparelessons = () => import("../../Page/Preparelessons/index.vue");
// 作业管理
const Job = () => import("../../Page/Job/index.vue");
// 资源管理
const Resource = () => import("../../Page/Resource/index.vue");
// 配置管理
const Configuration = () => import("../../Page/Configuration/index.vue");
// const EduLayout = () => import("../EduLayout/index.vue");
// 系统管理
const Set = () => import("../../Page/Set/index..vue");
// 大屏1：学校大数据平台 3D 可视化大屏
const SchoolBigScreen = () => import("../../Page/SchoolBigScreen/index.vue");
// 大屏2：3D 城市建筑立体大屏
const CityScreen = () => import("../../Page/ScreenCity/index.vue");
const routes = [
  // 注册
  {
    path: "/register",
    name: "Register",
    component: Register,
    hidden: true,
  },
  // 登录
  {
    path: "/login",
    name: "Login",
    component: Login,
    hidden: true,
  },
  {
    path: "/login",
    redirect: "/login",
  },
  {
    path: "/school-screen",
    name: "SchoolBigScreen",
    component: SchoolBigScreen,
  },
  {
    path: "/screen-city",
    name: "CityScreen",
    component: CityScreen,
  },
  {
    path: "/",
    name: "Layout",
    component: Layout,
    redirect: "/home",
    children: [
      // 主页
      {
        path: "home",
        name: "Home",
        component: Home,
      },
      // 系统管理
      {
        path: "set",
        name: "Set",
        component: Set,
      },
      // 走班排课
      {
        path: "classes",
        name: "Classes",
        component: Classes,
      },
      // 备课管理
      {
        path: "preparelessons",
        name: "Preparelessons",
        component: Preparelessons,
      },
      // 作业管理
      {
        path: "job",
        name: "Job",
        component: Job,
      },
      // 资源管理
      {
        path: "resource",
        name: "Resource",
        component: Resource,
      },
      // 配置管理
      {
        path: "configuration",
        name: "Configuration",
        component: Configuration,
      },
      // 教务管理/班级管理
      {
        path: "edu/grade",
        name: "Grade",
        component: Grade,
      },
      // 教务管理/基础信息维护
      {
        path: "edu/maintain",
        name: "Maintain",
        component: Maintain,
      },
      // 教务管理/学生管理
      {
        path: "edu/student",
        name: "Student",
        component: Student,
      },
      // 教务管理/教师管理
      {
        path: "edu/teacher",
        name: "Teacher",
        component: Teacher,
      },
    ],
  },
];
// 创建路由实例
const router = createRouter({
  // 路由模式
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 }),
});
// 路由守卫
router.beforeEach((to, from, next) => {
  // 获取本地token，看下是否登录
  const token = localStorage.getItem("token");
  // 自定义白名单，无需登录就能访问登录或注册
  const whiteList = ["/login", "/register"];
  // 是白名单，直接放行
  if (whiteList.includes(to.path)) {
    next();
  } else {
    // 有token直接到layout页
    if (token) {
      next();
    } else {
      // 没有token跳转登录
      next("/login");
    }
  }
});
// 导出
export default router;
