import axios from "axios";
import router from "../components/Router";
// 创建axios实例
const request = axios.create({
  // 请求基础路径
  baseURL: "http://localhost:3000",
  timeout: 3000,
  headers: {
    "Content-Type": "application/json",
  },
  baseURL: import.meta.env.DEV
    ? "http://localhost:3000"
    : "https://my-app.onrender.com",
});
// 请求拦截器
request.interceptors.request.use(
  // 接收两个回调
  // 请求成功
  (config) => {
    return config;
  },
  // 请求失败
  (error) => {
    return Promise.reject(error);
  },
);
// 响应拦截器,服务器返回响应后逻辑
request.interceptors.response.use(
  // 响应成功包含(status,headers,data)
  (response) => {
    // 只返回响应体
    return response.data;
  },
  // 响应失败
  (error) => {
    // 统一处理错误
    if (error.response?.status === 401) router.push("/login");
    return Promise.reject;
  },
);
export default request;
