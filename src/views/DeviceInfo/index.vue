<template>
  <div class="device-info-page">
    <div class="page-header">
      <div class="header-left">
        <el-button class="back-btn" text :icon="ArrowLeft" @click="router.back()">返回</el-button>
        <h3 class="page-title">登录设备管理</h3>
      </div>
      <el-button type="danger" plain :icon="Delete" @click="handleLogoutAll">
        退出所有设备
      </el-button>
    </div>

    <div class="scroll-content">
      <div class="device-section">
        <div class="section-title">当前设备</div>
        <div class="device-list">
          <div v-for="device in currentDevices" :key="device.id" class="device-card current">
            <div class="device-main">
              <div class="device-icon">
                <el-icon :size="28"
                  ><Monitor v-if="device.type === 'pc'" /><Iphone v-else
                /></el-icon>
              </div>
              <div class="device-info">
                <div class="device-name">
                  {{ device.name }}
                  <el-tag type="success" size="small">当前在线</el-tag>
                </div>
                <div v-if="device.brand || device.model" class="device-brand">
                  {{ device.brand }} {{ device.model }}
                </div>
                <div class="device-detail">
                  <span>{{ device.os }} · {{ device.browser }}</span>
                  <el-divider direction="vertical" />
                  <span>{{ device.ip }}</span>
                  <el-divider direction="vertical" />
                  <span>{{ device.location }}</span>
                </div>
                <div class="device-time">登录时间：{{ device.loginTime }}</div>
              </div>
            </div>
            <div class="device-actions">
              <el-button type="primary" disabled>当前设备</el-button>
            </div>
          </div>
        </div>
      </div>

      <div class="device-section">
        <div class="section-title">其他设备</div>
        <div class="device-list">
          <div v-for="device in otherDevices" :key="device.id" class="device-card">
            <div class="device-main">
              <div class="device-icon">
                <el-icon :size="28"
                  ><Monitor v-if="device.type === 'pc'" /><Iphone v-else
                /></el-icon>
              </div>
              <div class="device-info">
                <div class="device-name">
                  {{ device.name }}
                  <el-tag v-if="device.status === 'online'" type="info" size="small">在线</el-tag>
                  <el-tag v-else type="warning" size="small">已下线</el-tag>
                </div>
                <div v-if="device.brand || device.model" class="device-brand">
                  {{ device.brand }} {{ device.model }}
                </div>
                <div class="device-detail">
                  <span>{{ device.os }} · {{ device.browser }}</span>
                  <el-divider direction="vertical" />
                  <span>{{ device.ip }}</span>
                  <el-divider direction="vertical" />
                  <span>{{ device.location }}</span>
                </div>
                <div class="device-time">
                  登录时间：{{ device.loginTime }}
                  <span v-if="device.logoutTime"> · 下线时间：{{ device.logoutTime }}</span>
                </div>
              </div>
            </div>
            <div class="device-actions">
              <el-button
                v-if="device.status === 'online'"
                type="danger"
                plain
                @click="handleLogout(device)"
              >
                退出登录
              </el-button>
              <el-button v-else text type="danger" @click="handleRemove(device)">
                删除记录
              </el-button>
            </div>
          </div>
        </div>
      </div>

      <div class="device-section">
        <div class="section-title">登录历史</div>
        <el-table :data="historyDevices" stripe style="width: 100%">
          <el-table-column label="设备" min-width="160">
            <template #default="{ row }">
              <div class="table-device">
                <el-icon :size="18"><Monitor v-if="row.type === 'pc'" /><Iphone v-else /></el-icon>
                <span>{{ row.name }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="os" label="系统" width="120" />
          <el-table-column prop="browser" label="浏览器" width="140" />
          <el-table-column label="型号" width="160">
            <template #default="{ row }">
              <span v-if="row.brand || row.model">{{ row.brand }} {{ row.model }}</span>
              <span v-else style="color: var(--text-light)">-</span>
            </template>
          </el-table-column>
          <el-table-column prop="ip" label="IP 地址" width="140" />
          <el-table-column prop="location" label="地点" width="120" />
          <el-table-column prop="loginTime" label="登录时间" width="170" />
          <el-table-column prop="logoutTime" label="下线时间" width="170">
            <template #default="{ row }">
              <span v-if="row.logoutTime">{{ row.logoutTime }}</span>
              <el-tag v-else type="success" size="small">在线中</el-tag>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { ArrowLeft, Delete, Monitor, Iphone } from '@element-plus/icons-vue'
import { msgSuccess } from '@/utils/message'
import { ElMessageBox } from 'element-plus'
import { parseDeviceInfo, getCurrentTime, fetchIpLocation } from '@/utils/device'

const router = useRouter()

interface Device {
  id: number
  name: string
  brand: string
  model: string
  type: 'pc' | 'mobile'
  os: string
  browser: string
  ip: string
  location: string
  loginTime: string
  logoutTime?: string
  status: 'online' | 'offline'
}

const currentDevices = ref<Device[]>([
  {
    id: 1,
    name: 'Windows PC',
    brand: '',
    model: '',
    type: 'pc',
    os: 'Windows 11',
    browser: 'Chrome 125',
    ip: '192.168.1.105',
    location: '杭州市',
    loginTime: '2026-05-24 09:30:00',
    status: 'online',
  },
])

// 初始化当前设备真实信息
onMounted(async () => {
  const info = await parseDeviceInfo()
  const { ip, location } = await fetchIpLocation()
  currentDevices.value = [
    {
      id: 1,
      name: info.name,
      brand: info.brand,
      model: info.model,
      type: info.type,
      os: info.os,
      browser: info.browser,
      ip,
      location,
      loginTime: getCurrentTime(),
      status: 'online',
    },
  ]
})

const otherDevices = ref<Device[]>([
  {
    id: 2,
    name: 'iPhone 15 Pro',
    brand: 'Apple',
    model: 'iPhone 15 Pro',
    type: 'mobile',
    os: 'iOS 18',
    browser: 'Safari',
    ip: '117.89.123.45',
    location: '南京市',
    loginTime: '2026-05-23 14:20:00',
    status: 'online',
  },
  {
    id: 3,
    name: 'MacBook Pro',
    brand: 'Apple',
    model: 'MacBook Pro',
    type: 'pc',
    os: 'macOS 15',
    browser: 'Edge 124',
    ip: '183.62.78.90',
    location: '上海市',
    loginTime: '2026-05-22 10:15:00',
    logoutTime: '2026-05-22 18:40:00',
    status: 'offline',
  },
])

const historyDevices = computed<Device[]>(() => [
  ...currentDevices.value,
  ...otherDevices.value,
  {
    id: 4,
    name: 'iPad Air',
    brand: 'Apple',
    model: 'iPad Air',
    type: 'mobile',
    os: 'iPadOS 17',
    browser: 'Safari',
    ip: '112.34.56.78',
    location: '北京市',
    loginTime: '2026-05-20 08:00:00',
    logoutTime: '2026-05-20 20:30:00',
    status: 'offline',
  },
  {
    id: 5,
    name: 'Android Phone',
    brand: 'Xiaomi',
    model: '14 Pro',
    type: 'mobile',
    os: 'Android 14',
    browser: 'Chrome 124',
    ip: '223.78.90.12',
    location: '广州市',
    loginTime: '2026-05-18 16:45:00',
    logoutTime: '2026-05-18 22:10:00',
    status: 'offline',
  },
])

const handleLogout = async (device: Device) => {
  try {
    await ElMessageBox.confirm(
      `确定要将「${device.name}」退出登录吗？退出后该设备需要重新登录。`,
      '确认退出',
      { confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning' }
    )
    device.status = 'offline'
    device.logoutTime = new Date()
      .toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      })
      .replace(/\//g, '-')
    msgSuccess('已退出该设备')
  } catch {
    // 取消
  }
}

const handleRemove = async (device: Device) => {
  try {
    await ElMessageBox.confirm(`确定删除「${device.name}」的登录记录吗？`, '删除确认', {
      confirmButtonText: '删除',
      cancelButtonText: '取消',
      type: 'warning',
    })
    otherDevices.value = otherDevices.value.filter((d) => d.id !== device.id)
    historyDevices.value = historyDevices.value.filter((d) => d.id !== device.id)
    msgSuccess('记录已删除')
  } catch {
    // 取消
  }
}

const handleLogoutAll = async () => {
  try {
    await ElMessageBox.confirm('确定要退出除当前设备外的所有登录吗？', '确认退出所有设备', {
      confirmButtonText: '确定退出',
      cancelButtonText: '取消',
      type: 'warning',
    })
    otherDevices.value.forEach((d) => {
      if (d.status === 'online') {
        d.status = 'offline'
        d.logoutTime = new Date()
          .toLocaleString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
          })
          .replace(/\//g, '-')
      }
    })
    msgSuccess('已退出所有其他设备')
  } catch {
    // 取消
  }
}
</script>

<style scoped lang="scss">
.device-info-page {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 0;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
  padding-bottom: 16px;
  margin-bottom: 8px;

  .header-left {
    display: flex;
    align-items: center;
    gap: 16px;

    .back-btn {
      padding-left: 0;
      padding-right: 0;
      &:hover {
        color: var(--accent);
      }
    }

    .page-title {
      font-size: 18px;
      font-weight: 600;
      color: var(--text-h);
      margin: 0;
    }
  }
}

.scroll-content {
  flex: 1;
  overflow-y: auto;
  min-height: 0;
}

.device-section {
  margin-bottom: 32px;

  .section-title {
    font-size: 15px;
    font-weight: 600;
    color: var(--text-h);
    margin-bottom: 16px;
    padding-left: 8px;
    border-left: 3px solid var(--accent);
  }
}

.device-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.device-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background: var(--panel-bg);
  border: 1px solid var(--border);
  border-radius: 8px;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: var(--shadow);
  }

  &.current {
    border-color: color-mix(in srgb, var(--accent) 30%, var(--border));
    background: color-mix(in srgb, var(--accent) 3%, var(--panel-bg));
  }
}

.device-main {
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;
  min-width: 0;
}

.device-icon {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--accent) 8%, transparent);
  color: var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.device-info {
  flex: 1;
  min-width: 0;
}

.device-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-h);
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.device-detail {
  font-size: 13px;
  color: var(--text);
  margin-bottom: 4px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0;
}

.device-brand {
  font-size: 13px;
  color: var(--text);
  margin-bottom: 4px;
}

.device-time {
  font-size: 12px;
  color: var(--text-light);
}

.device-actions {
  flex-shrink: 0;
  margin-left: 16px;
}

.table-device {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text-h);

  .el-icon {
    color: var(--accent);
  }
}

@media (max-width: 768px) {
  .device-card {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .device-actions {
    margin-left: 0;
    width: 100%;

    .el-button {
      width: 100%;
    }
  }
}
</style>
