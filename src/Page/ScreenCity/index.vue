<template>
  <div class="screen-box">
    <div id="city" class="chart"></div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from "vue";
import * as echarts from "echarts";
import "echarts-gl";

let chart = null;

onMounted(() => {
  chart = echarts.init(document.getElementById("city"));
  const option = {
    backgroundColor: "#000820",
    grid3d: {
      width: "100%",
      height: "100%",
      viewAngle: 40,
      tilt: 20,
    },
    series: [
      {
        type: "bar3d",
        data: [
          [10, 10, 80],
          [20, 15, 60],
          [30, 8, 90],
          [15, 20, 70],
          [25, 12, 85],
          [35, 18, 65],
          [8, 25, 75],
          [22, 22, 95],
          [32, 10, 70],
        ],
        barWidth: 8,
        barDepth: 8,
        itemStyle: {
          color: "#00b8ff",
          opacity: 0.8,
        },
      },
    ],
  };
  chart.setOption(option);
  window.addEventListener("resize", () => chart.resize());
});

onUnmounted(() => {
  chart.dispose();
});
</script>

<style scoped>
.screen-box {
  width: 100%;
  height: 100vh;
  overflow: hidden;
}
.chart {
  width: 100%;
  height: 100%;
}
</style>
