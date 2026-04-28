<template>
  <div class="big-screen-container">
    <!-- 顶部标题栏 -->
    <div class="header">
      <div class="title">学校大数据平台</div>
      <div class="weather-time">☀ 晴 15~20℃ | 2019年1月10日 16:59</div>
    </div>

    <!-- 主体网格布局 -->
    <div class="main-grid">
      <!-- 左上：人员进出 -->
      <div class="grid-item item-1">
        <div class="card-title">人员进出 ////////</div>
        <div class="person-content">
          <div class="ring-chart">
            <div id="personRing" class="chart"></div>
          </div>
          <div class="person-stats">
            <div class="stat-item">
              <span>接入量</span>
              <span class="num">66人</span>
            </div>
            <div class="stat-item">
              <span>正在排队</span>
              <span class="num">66人</span>
            </div>
            <div class="stat-item">
              <span>平均耗时</span>
              <span class="num">6分钟</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 中上：全校人数+班级考勤 -->
      <div class="grid-item item-2">
        <div class="total-count">
          <span class="label">全校人数</span>
          <span class="count-num">5000</span>
          <span class="unit">人</span>
        </div>
        <div class="card-title">班级考勤 ////////</div>
        <div id="classAttendance" class="chart full-chart"></div>
      </div>

      <!-- 右上：车辆管理 -->
      <div class="grid-item item-3">
        <div class="card-title">车辆管理 ////////</div>

        <div class="business-title">业务考核</div>
        <div class="business-stats">
          <div class="business-item">今日业务量 <span>60件</span></div>
          <div class="business-item">本月业务量 <span>180件</span></div>
          <div class="business-item">本年业务量 <span>690件</span></div>
        </div>

        <div id="businessRing" class="chart small-chart"></div>

        <div class="reward-title">奖励加分</div>
        <div id="rewardBar" class="chart small-chart"></div>

        <div class="window-title">窗口管理</div>
        <div class="window-rings">
          <div class="window-ring-item">
            <div id="window1" class="mini-chart"></div>
            <span>窗口负责人管理</span>
          </div>
          <div class="window-ring-item">
            <div id="window2" class="mini-chart"></div>
            <span>工作人员管理</span>
          </div>
          <div class="window-ring-item">
            <div id="window3" class="mini-chart"></div>
            <span>窗容窗貌</span>
          </div>
          <div class="window-ring-item">
            <div id="window4" class="mini-chart"></div>
            <span>协调配合</span>
          </div>
        </div>

        <div id="windowBar" class="chart small-chart"></div>
      </div>

      <!-- 左下：迟到统计 -->
      <div class="grid-item item-4">
        <div class="card-title">迟到统计 ////////</div>
        <div class="late-table">
          <table>
            <thead>
              <tr>
                <th>排名</th>
                <th>人员</th>
                <th>满意度</th>
                <th>参评率</th>
                <th>接续量</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in tableData" :key="index">
                <td>{{ item.rank }}</td>
                <td>{{ item.person }}</td>
                <td>{{ item.satisfaction }}</td>
                <td>{{ item.rate }}</td>
                <td>{{ item.count }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 中下：考勤异常 -->
      <div class="grid-item item-5">
        <div class="card-title">考勤异常 ////////</div>
        <div id="attendanceAbnormal" class="chart full-chart"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import * as echarts from "echarts";
import "echarts-gl";
import request from "../../utils/request";
import { ElMessage, ElMessageBox } from "element-plus";
import axios from "axios";
import { ca } from "element-plus/es/locales.mjs";
const loadData = async () => {
  try {
    // ✅ await 必须包在 async 函数里！
    const res = await request.get("/schoolData");
    const data = res.data;

    // 更新数据（从 json-server 读取）
    if (data.tableData) tableData.value = data.tableData;
    if (data.totalCount) totalCount.value = data.totalCount;
    if (data.classAttendance) classAttendanceData.value = data.classAttendance;

    // 数据更新后，刷新图表
    updateCharts();
  } catch (err) {
    console.log("接口请求失败，使用默认数据：", err);
  }
};
// 表格数据
const tableData = ref([
  { rank: 1, person: 446, satisfaction: "98%", rate: "96%", count: 401 },
  { rank: 1, person: 446, satisfaction: "98%", rate: "96%", count: 401 },
  { rank: 1, person: 446, satisfaction: "98%", rate: "96%", count: 401 },
  { rank: 1, person: 446, satisfaction: "98%", rate: "96%", count: 401 },
  { rank: 1, person: 446, satisfaction: "98%", rate: "96%", count: 401 },
  { rank: 1, person: 446, satisfaction: "98%", rate: "96%", count: 401 },
]);
// 存储班级考勤数据
const classAttendanceData = ref({
  line1: [],
  line2: [],
});
// 全校总人数
const totalCount = ref(5000);

// 存储所有图表实例
const charts = {};

// 初始化所有图表
const initAllCharts = () => {
  // 1. 人员进出环形图
  charts.personRing = echarts.init(document.getElementById("personRing"));
  charts.personRing.setOption({
    backgroundColor: "transparent",
    series: [
      {
        type: "pie",
        radius: ["40%", "70%"],
        center: ["50%", "50%"],
        label: {
          show: true,
          position: "center",
          fontSize: 24,
          color: "#fff",
          formatter: "298",
        },
        labelLine: { show: false },
        data: [
          { value: 68, name: "管理员在线", itemStyle: { color: "#0099ff" } },
          { value: 68, name: "管理员在线", itemStyle: { color: "#ff6600" } },
          { value: 68, name: "管理员在线", itemStyle: { color: "#ffcc00" } },
          { value: 68, name: "管理员在线", itemStyle: { color: "#00cc99" } },
        ],
      },
    ],
  });

  // 2. 班级考勤折线图
  charts.classAttendance = echarts.init(
    document.getElementById("classAttendance"),
  );
  charts.classAttendance.setOption({
    backgroundColor: "transparent",
    grid: { left: "5%", right: "5%", top: "10%", bottom: "10%" },
    xAxis: {
      type: "category",
      data: [
        "01:00",
        "03:00",
        "05:00",
        "07:00",
        "09:00",
        "11:00",
        "13:00",
        "15:00",
        "17:00",
        "19:00",
      ],
      axisLine: { lineStyle: { color: "#0099ff" } },
      axisLabel: { color: "#fff" },
    },
    yAxis: {
      type: "value",
      axisLine: { lineStyle: { color: "#0099ff" } },
      axisLabel: { color: "#fff" },
      splitLine: { lineStyle: { color: "rgba(0,153,255,0.2)" } },
    },
    series: [
      {
        type: "line",
        data: [500, 300, 400, 200, 350, 500, 450, 300, 400, 600],
        lineStyle: { width: 2, color: "#00ccff" },
        showSymbol: false,
        smooth: true,
      },
      {
        type: "line",
        data: [300, 100, 200, 150, 200, 300, 350, 250, 300, 500],
        lineStyle: { width: 2, color: "#ff6600" },
        showSymbol: false,
        smooth: true,
      },
    ],
  });

  // 3. 业务考核环形图
  charts.businessRing = echarts.init(document.getElementById("businessRing"));
  charts.businessRing.setOption({
    backgroundColor: "transparent",
    series: [
      {
        type: "pie",
        radius: ["40%", "70%"],
        center: ["50%", "50%"],
        labelLine: { show: false },
        label: { show: false },
        data: [
          { value: 40, name: "在线审批", itemStyle: { color: "#0066ff" } },
          { value: 30, name: "项目进驻", itemStyle: { color: "#00ccff" } },
          { value: 20, name: "电子招生", itemStyle: { color: "#ff9900" } },
          { value: 10, name: "成与应用", itemStyle: { color: "#ff3300" } },
          { value: 40, name: "并联审批", itemStyle: { color: "#ff0066" } },
        ],
      },
    ],
  });

  // 4. 奖励加分条形图
  charts.rewardBar = echarts.init(document.getElementById("rewardBar"));
  charts.rewardBar.setOption({
    backgroundColor: "transparent",
    grid: { left: "10%", right: "5%", top: "5%", bottom: "5%" },
    xAxis: {
      type: "value",
      axisLine: { show: false },
      axisLabel: { show: false },
      splitLine: { show: false },
    },
    yAxis: {
      type: "category",
      data: ["上报信息被采纳", "收到表扬信/锦旗", "获得表彰"],
      axisLine: { show: false },
      axisLabel: { color: "#fff", fontSize: 12 },
    },
    series: [
      {
        type: "bar",
        barWidth: 10,
        data: [
          { value: 30, itemStyle: { color: "#0099ff" } },
          { value: 42, itemStyle: { color: "#00ccff" } },
          { value: 18, itemStyle: { color: "#00ff99" } },
        ],
      },
    ],
  });

  // 5. 窗口管理小环形图
  const initWindowRing = (id, score) => {
    const chart = echarts.init(document.getElementById(id));
    chart.setOption({
      backgroundColor: "transparent",
      series: [
        {
          type: "gauge",
          startAngle: 90,
          endAngle: -270,
          radius: "80%",
          axisLine: {
            lineStyle: {
              width: 8,
              color: [[1, "rgba(0,153,255,0.2)"]],
            },
          },
          pointer: { show: false },
          axisTick: { show: false },
          splitLine: { show: false },
          axisLabel: { show: false },
          title: { show: false },
          detail: {
            show: true,
            position: "center",
            color: "#fff",
            fontSize: 12,
            formatter: `${score}分`,
          },
          data: [{ value: score * 10 }],
        },
      ],
    });
    return chart;
  };
  charts.window1 = initWindowRing("window1", 6);
  charts.window2 = initWindowRing("window2", 4);
  charts.window3 = initWindowRing("window3", 8);
  charts.window4 = initWindowRing("window4", 3);

  // 6. 窗口管理柱状图
  charts.windowBar = echarts.init(document.getElementById("windowBar"));
  charts.windowBar.setOption({
    backgroundColor: "transparent",
    grid: { left: "5%", right: "5%", top: "10%", bottom: "10%" },
    xAxis: {
      type: "category",
      data: [
        "区局",
        "沌阳所",
        "沌口所",
        "军山所",
        "纱帽所",
        "邓南所",
        "湘口所",
        "东荆所",
      ],
      axisLine: { lineStyle: { color: "#0099ff" } },
      axisLabel: { color: "#fff", fontSize: 10, rotate: 45 },
    },
    yAxis: {
      type: "value",
      axisLine: { lineStyle: { color: "#0099ff" } },
      axisLabel: { color: "#fff" },
      splitLine: { lineStyle: { color: "rgba(0,153,255,0.2)" } },
    },
    series: [
      {
        type: "bar",
        stack: "total",
        data: [70, 50, 40, 80, 60, 30, 70, 20],
        itemStyle: { color: "#0066ff" },
      },
      {
        type: "bar",
        stack: "total",
        data: [20, 30, 20, 10, 20, 10, 20, 10],
        itemStyle: { color: "#00ccff" },
      },
      {
        type: "bar",
        stack: "total",
        data: [10, 20, 40, 10, 20, 60, 10, 70],
        itemStyle: { color: "#ff9900" },
      },
    ],
  });

  // 7. 考勤异常面积图
  charts.attendanceAbnormal = echarts.init(
    document.getElementById("attendanceAbnormal"),
  );
  charts.attendanceAbnormal.setOption({
    backgroundColor: "transparent",
    grid: { left: "5%", right: "5%", top: "10%", bottom: "10%" },
    xAxis: {
      type: "category",
      data: ["2014", "2015", "2016", "2017", "2018"],
      axisLine: { lineStyle: { color: "#0099ff" } },
      axisLabel: { color: "#fff" },
    },
    yAxis: {
      type: "value",
      axisLine: { lineStyle: { color: "#0099ff" } },
      axisLabel: { color: "#fff" },
      splitLine: { lineStyle: { color: "rgba(0,153,255,0.2)" } },
    },
    series: [
      {
        type: "line",
        areaStyle: { color: "rgba(0,153,255,0.3)" },
        lineStyle: { width: 2, color: "#0099ff" },
        data: [0, 150000, 100000, 120000, 180000],
        smooth: true,
        showSymbol: false,
      },
    ],
  });
};

// 从json-server加载数据（联动）
const loadDataFromJson = async () => {
  try {
    // 读取学校数据
    const res = await request.get("/schoolData");
    if (res.data) {
      // 更新全校人数
      document.querySelector(".count-num").textContent =
        res.data.totalCount || 5000;
      // 更新表格数据
      if (res.data.tableData) tableData.value = res.data.tableData;
      // 更新图表数据（示例：更新班级考勤）
      if (res.data.classAttendance) {
        charts.classAttendance.setOption({
          series: [
            { data: res.data.classAttendance.line1 },
            { data: res.data.classAttendance.line2 },
          ],
        });
      }
    }
  } catch (err) {
    console.log("使用默认数据，json-server未配置schoolData接口");
  }
};

// 窗口自适应
const resizeCharts = () => {
  Object.values(charts).forEach((chart) => chart.resize());
};

onMounted(() => {
  loadData();
  initAllCharts();
  loadDataFromJson();
  window.addEventListener("resize", resizeCharts);
});

onUnmounted(() => {
  window.removeEventListener("resize", resizeCharts);
  Object.values(charts).forEach((chart) => chart.dispose());
});
</script>

<style scoped>
/* 全局样式 */
.big-screen-container {
  width: 100%;
  height: 100vh;
  /* 1. 纯色背景完全遮挡背后内容（替换原来的透明/网格背景） */
  background: #000820;
  /* 2. 最高层级，压过所有其他元素 */
  z-index: 9999;
  /* 3. 绝对定位，独占整个屏幕 */
  position: fixed;
  top: 0;
  left: 0;
  /* 原有样式保留 */
  color: #fff;
  padding: 10px;
  box-sizing: border-box;
  font-family: "Microsoft Yahei";
  /* 可选：禁止内容溢出 */
  overflow: hidden;
}

/* 顶部标题 */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  padding: 10px;
  background: rgba(0, 30, 80, 0.5);
  border: 1px solid #0099ff;
  border-radius: 4px;
}
.title {
  font-size: 28px;
  color: #00ccff;
  font-weight: bold;
}
.weather-time {
  font-size: 16px;
  color: #99ccff;
}

/* 网格布局 */
.main-grid {
  display: grid;
  grid-template-columns: 1fr 2fr 1.5fr;
  grid-template-rows: 1fr 1fr;
  gap: 10px;
  height: calc(100vh - 80px);
}
.grid-item {
  background: rgba(0, 30, 80, 0.5);
  border: 1px solid #0099ff;
  border-radius: 4px;
  padding: 10px;
  box-sizing: border-box;
}
.item-1 {
  grid-area: 1 / 1 / 2 / 2;
}
.item-2 {
  grid-area: 1 / 2 / 2 / 3;
}
.item-3 {
  grid-area: 1 / 3 / 3 / 4;
}
.item-4 {
  grid-area: 2 / 1 / 3 / 2;
}
.item-5 {
  grid-area: 2 / 2 / 3 / 3;
}

/* 通用卡片标题 */
.card-title {
  color: #00ccff;
  font-size: 14px;
  margin-bottom: 10px;
  border-bottom: 1px solid rgba(0, 153, 255, 0.3);
  padding-bottom: 5px;
}

/* 人员进出模块 */
.person-content {
  display: flex;
  height: calc(100% - 30px);
}
.ring-chart {
  flex: 1;
  height: 100%;
}
.person-stats {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;
}
.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.stat-item .num {
  font-size: 24px;
  color: #00ccff;
  font-weight: bold;
  background: rgba(0, 100, 200, 0.5);
  padding: 5px 15px;
  border-radius: 4px;
  margin-top: 5px;
}

/* 全校人数 */
.total-count {
  text-align: center;
  margin-bottom: 10px;
}
.label {
  font-size: 16px;
  color: #99ccff;
}
.count-num {
  font-size: 36px;
  color: #00ccff;
  font-weight: bold;
  margin: 0 5px;
}
.unit {
  font-size: 16px;
  color: #99ccff;
}

/* 图表尺寸 */
.chart {
  width: 100%;
  height: 100%;
}
.full-chart {
  height: calc(100% - 60px);
}
.small-chart {
  height: 120px;
  margin-bottom: 10px;
}
.mini-chart {
  width: 60px;
  height: 60px;
  margin: 0 auto;
}

/* 业务考核 */
.business-title,
.reward-title,
.window-title {
  color: #00ccff;
  font-size: 14px;
  margin: 10px 0 5px;
}
.business-stats {
  margin-bottom: 10px;
}
.business-item {
  display: flex;
  justify-content: space-between;
  padding: 2px 0;
}
.business-item span:last-child {
  color: #00ccff;
  font-weight: bold;
}

/* 窗口管理 */
.window-rings {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  margin-bottom: 10px;
}
.window-ring-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 80px;
  margin-bottom: 10px;
  font-size: 12px;
}

/* 迟到统计表 */
.late-table {
  width: 100%;
  height: calc(100% - 30px);
  overflow: auto;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th,
td {
  border: 1px solid rgba(0, 153, 255, 0.3);
  padding: 5px;
  text-align: center;
  font-size: 12px;
}
th {
  background: rgba(0, 100, 200, 0.5);
  color: #00ccff;
}
</style>
