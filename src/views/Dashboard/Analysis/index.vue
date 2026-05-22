<template>
  <div class="analysis-page">
    <!-- 顶部统计卡片 -->
    <el-row :gutter="16" class="stat-row">
      <el-col v-for="item in statCards" :key="item.title" :xs="24" :sm="12" :lg="6">
        <el-card shadow="never" class="stat-card">
          <div class="stat-title">{{ item.title }}</div>
          <div class="stat-value-row">
            <span class="stat-current">{{ item.current }}</span>
            <el-icon :size="28" :color="item.color">
              <component :is="item.icon" />
            </el-icon>
          </div>
          <div class="stat-footer">
            <span class="stat-label">{{ item.label }}</span>
            <span class="stat-total">{{ item.total }}</span>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 流量趋势 -->
    <el-card shadow="never" class="chart-card">
      <template #header>
        <div class="chart-header">
          <el-radio-group v-model="trendTab" size="small">
            <el-radio-button label="day">流量趋势</el-radio-button>
            <el-radio-button label="month">月访问量</el-radio-button>
          </el-radio-group>
        </div>
      </template>
      <v-chart class="trend-chart" :option="trendOption" autoresize />
    </el-card>

    <!-- 底部图表 -->
    <el-row :gutter="16" class="bottom-row">
      <el-col :xs="24" :md="8">
        <el-card shadow="never" class="chart-card">
          <template #header>
            <span class="card-title">访问数量</span>
          </template>
          <v-chart class="bottom-chart" :option="radarOption" autoresize />
        </el-card>
      </el-col>
      <el-col :xs="24" :md="8">
        <el-card shadow="never" class="chart-card">
          <template #header>
            <span class="card-title">访问来源</span>
          </template>
          <v-chart class="bottom-chart" :option="ringOption" autoresize />
        </el-card>
      </el-col>
      <el-col :xs="24" :md="8">
        <el-card shadow="never" class="chart-card">
          <template #header>
            <span class="card-title">访问来源</span>
          </template>
          <v-chart class="bottom-chart" :option="roseOption" autoresize />
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart, RadarChart, PieChart } from 'echarts/charts'
import {
  GridComponent,
  TooltipComponent,
  LegendComponent,
  RadarComponent,
  TitleComponent,
} from 'echarts/components'
import VChart from 'vue-echarts'
import { UserFilled, View, Download, Timer } from '@element-plus/icons-vue'
import { useAppStore } from '@/store/app'

use([
  CanvasRenderer,
  LineChart,
  RadarChart,
  PieChart,
  GridComponent,
  TooltipComponent,
  LegendComponent,
  RadarComponent,
  TitleComponent,
])

const appStore = useAppStore()
const isDark = computed(() => appStore.themeMode === 'dark')

// 图表通用颜色
const chartTextColor = computed(() => (isDark.value ? '#9ca3af' : '#6b6375'))
const chartAxisColor = computed(() => (isDark.value ? '#2e303a' : '#e5e4e7'))
const chartSplitColor = computed(() => (isDark.value ? '#2e303a' : '#e5e4e7'))

// 顶部统计卡片
const statCards = [
  {
    title: '用户量',
    current: '2,000',
    label: '总用户量',
    total: '120,000',
    icon: UserFilled,
    color: '#409eff',
  },
  {
    title: '访问量',
    current: '20,000',
    label: '总访问量',
    total: '500,000',
    icon: View,
    color: '#e6a23c',
  },
  {
    title: '下载量',
    current: '8,000',
    label: '总下载量',
    total: '120,000',
    icon: Download,
    color: '#67c23a',
  },
  {
    title: '使用量',
    current: '5,000',
    label: '总使用量',
    total: '50,000',
    icon: Timer,
    color: '#f56c6c',
  },
]

// 流量趋势 Tab
const trendTab = ref('day')

// 生成模拟数据
function generateHourData() {
  const hours = [
    '6:00',
    '7:00',
    '8:00',
    '9:00',
    '10:00',
    '11:00',
    '12:00',
    '13:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00',
    '18:00',
    '19:00',
    '20:00',
    '21:00',
    '22:00',
    '23:00',
  ]
  const data1 = [
    0, 1200, 4500, 11000, 22000, 38000, 52000, 64000, 48000, 32000, 18000, 12000, 8000, 15000,
    28000, 42000, 58000, 70000, 52000, 36000, 22000, 12000, 5000, 1500,
  ]
  const data2 = [
    0, 800, 2800, 6500, 12000, 18000, 22000, 18000, 12000, 6000, 3000, 1500, 800, 5000, 10000,
    15000, 22000, 18000, 12000, 7000, 3500, 1500, 600, 200,
  ]
  return { hours, data1, data2 }
}

function generateMonthData() {
  const months = [
    '1月',
    '2月',
    '3月',
    '4月',
    '5月',
    '6月',
    '7月',
    '8月',
    '9月',
    '10月',
    '11月',
    '12月',
  ]
  const data1 = [
    120000, 132000, 101000, 134000, 90000, 230000, 210000, 201000, 154000, 190000, 230000, 250000,
  ]
  const data2 = [45000, 52000, 38000, 55000, 32000, 78000, 72000, 68000, 52000, 65000, 78000, 85000]
  return { months, data1, data2 }
}

const trendOption = computed(() => {
  const isDay = trendTab.value === 'day'
  const source = isDay ? generateHourData() : generateMonthData()
  const xData = isDay ? source.hours : source.months
  const data1 = source.data1
  const data2 = source.data2

  return {
    tooltip: {
      trigger: 'axis',
      backgroundColor: isDark.value ? '#1f2028' : '#fff',
      borderColor: isDark.value ? '#2e303a' : '#e5e4e7',
      textStyle: { color: chartTextColor.value },
    },
    legend: {
      data: ['访问', '趋势'],
      textStyle: { color: chartTextColor.value },
      bottom: 0,
    },
    grid: {
      left: '2%',
      right: '3%',
      bottom: '10%',
      top: '8%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: xData,
      axisLine: { lineStyle: { color: chartAxisColor.value } },
      axisLabel: { color: chartTextColor.value },
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: chartSplitColor.value, type: 'dashed' } },
      axisLabel: { color: chartTextColor.value },
    },
    series: [
      {
        name: '访问',
        type: 'line',
        smooth: true,
        symbol: 'none',
        lineStyle: { width: 0 },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(64, 158, 255, 0.6)' },
              { offset: 1, color: 'rgba(64, 158, 255, 0.05)' },
            ],
          },
        },
        data: data1,
      },
      {
        name: '趋势',
        type: 'line',
        smooth: true,
        symbol: 'none',
        lineStyle: { width: 0 },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(19, 194, 194, 0.6)' },
              { offset: 1, color: 'rgba(19, 194, 194, 0.05)' },
            ],
          },
        },
        data: data2,
      },
    ],
  }
})

// 雷达图
const radarOption = computed(() => ({
  tooltip: {
    backgroundColor: isDark.value ? '#1f2028' : '#fff',
    borderColor: isDark.value ? '#2e303a' : '#e5e4e7',
    textStyle: { color: chartTextColor.value },
  },
  legend: {
    data: ['访问', '趋势'],
    bottom: 0,
    textStyle: { color: chartTextColor.value },
  },
  radar: {
    indicator: [
      { name: '网页', max: 6500 },
      { name: '其它', max: 16000 },
      { name: '第三方', max: 30000 },
      { name: '客户端', max: 38000 },
      { name: 'Ipad', max: 52000 },
      { name: '移动端', max: 25000 },
    ],
    shape: 'polygon',
    splitNumber: 5,
    axisName: {
      color: chartTextColor.value,
    },
    splitLine: {
      lineStyle: {
        color: isDark.value ? '#2e303a' : '#e5e4e7',
      },
    },
    splitArea: {
      show: false,
    },
    axisLine: {
      lineStyle: {
        color: isDark.value ? '#2e303a' : '#e5e4e7',
      },
    },
  },
  series: [
    {
      name: '访问 vs 趋势',
      type: 'radar',
      data: [
        {
          value: [4200, 3000, 20000, 35000, 50000, 18000],
          name: '访问',
          areaStyle: {
            color: 'rgba(192, 132, 252, 0.3)',
          },
          lineStyle: {
            color: '#c084fc',
          },
          itemStyle: {
            color: '#c084fc',
          },
        },
        {
          value: [5000, 14000, 28000, 31000, 42000, 21000],
          name: '趋势',
          areaStyle: {
            color: 'rgba(64, 158, 255, 0.3)',
          },
          lineStyle: {
            color: '#409eff',
          },
          itemStyle: {
            color: '#409eff',
          },
        },
      ],
    },
  ],
}))

// 环形图
const ringOption = computed(() => ({
  tooltip: {
    trigger: 'item',
    backgroundColor: isDark.value ? '#1f2028' : '#fff',
    borderColor: isDark.value ? '#2e303a' : '#e5e4e7',
    textStyle: { color: chartTextColor.value },
  },
  legend: {
    bottom: 0,
    textStyle: { color: chartTextColor.value },
  },
  series: [
    {
      name: '访问来源',
      type: 'pie',
      radius: ['45%', '70%'],
      center: ['50%', '45%'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 8,
        borderColor: isDark.value ? '#1f2028' : '#fff',
        borderWidth: 2,
      },
      label: {
        show: false,
      },
      emphasis: {
        label: {
          show: false,
        },
      },
      labelLine: {
        show: false,
      },
      data: [
        { value: 1048, name: '搜索引擎', itemStyle: { color: '#60a5fa' } },
        { value: 735, name: '直接访问', itemStyle: { color: '#c084fc' } },
        { value: 580, name: '邮件营销', itemStyle: { color: '#5eead4' } },
        { value: 484, name: '联盟广告', itemStyle: { color: '#2dd4bf' } },
      ],
    },
  ],
}))

// 玫瑰饼图
const roseOption = computed(() => ({
  tooltip: {
    trigger: 'item',
    backgroundColor: isDark.value ? '#1f2028' : '#fff',
    borderColor: isDark.value ? '#2e303a' : '#e5e4e7',
    textStyle: { color: chartTextColor.value },
  },
  series: [
    {
      name: '访问来源',
      type: 'pie',
      radius: [20, 100],
      center: ['50%', '50%'],
      roseType: 'area',
      itemStyle: {
        borderRadius: 4,
      },
      label: {
        color: chartTextColor.value,
      },
      data: [
        { value: 40, name: '技术支持', itemStyle: { color: '#60a5fa' } },
        { value: 32, name: '定制', itemStyle: { color: '#c084fc' } },
        { value: 28, name: '远程', itemStyle: { color: '#5eead4' } },
        { value: 26, name: '外包', itemStyle: { color: '#2dd4bf' } },
      ],
    },
  ],
}))
</script>

<style scoped lang="scss">
.stat-row {
  margin-bottom: 16px;
}

.stat-card {
  border-radius: 8px;

  :deep(.el-card__body) {
    padding: 16px 20px;
  }
}

.stat-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-h);
  margin-bottom: 8px;
}

.stat-value-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.stat-current {
  font-size: 26px;
  font-weight: 700;
  color: var(--text-h);
}

.stat-footer {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--text);
}

.chart-card {
  border-radius: 8px;
  margin-bottom: 16px;

  :deep(.el-card__header) {
    padding: 14px 20px;
    border-bottom: 1px solid var(--border);
  }

  :deep(.el-card__body) {
    padding: 16px 20px;
  }
}

.chart-header {
  display: flex;
  align-items: center;
}

.card-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-h);
}

.trend-chart {
  width: 100%;
  height: 380px;
}

.bottom-chart {
  width: 100%;
  height: 320px;
}
</style>
