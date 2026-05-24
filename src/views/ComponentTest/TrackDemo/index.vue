<template>
  <div class="page-container">
    <h1>埋点指令测试</h1>
    <p class="desc">测试 v-track 指令在各种元素上的触发情况，点击后查看浏览器控制台输出。</p>

    <el-row :gutter="20">
      <!-- 原生按钮测试 -->
      <el-col :xs="24" :sm="12" :lg="8">
        <el-card class="demo-card">
          <template #header>
            <span>原生元素</span>
          </template>
          <div class="btn-group">
            <button v-track="'native_button_click'" class="native-btn">原生 button</button>
            <div v-track="{ event: 'native_div_click', name: '原生 div' }" class="native-box">
              原生 div
            </div>
            <span v-track="{ event: 'native_span_click', name: '原生 span' }" class="native-text"
              >原生 span</span
            >
          </div>
        </el-card>
      </el-col>

      <!-- Element Plus 按钮测试 -->
      <el-col :xs="24" :sm="12" :lg="8">
        <el-card class="demo-card">
          <template #header>
            <span>Element Plus 组件</span>
          </template>
          <div class="btn-group">
            <el-button v-track="{ event: 'el_button_click', name: 'ElButton 点击' }"
              >默认按钮</el-button
            >
            <el-button
              v-track="{ event: 'el_primary_click', name: '主要按钮', data: { type: 'primary' } }"
              type="primary"
            >
              主要按钮
            </el-button>
            <el-button v-track="{ event: 'el_danger_click', name: '危险按钮' }" type="danger" plain>
              危险按钮
            </el-button>
          </div>
        </el-card>
      </el-col>

      <!-- 自定义事件测试 -->
      <el-col :xs="24" :sm="12" :lg="8">
        <el-card class="demo-card">
          <template #header>
            <span>自定义触发事件</span>
          </template>
          <div class="btn-group">
            <el-input
              v-track:mouseenter="{ event: 'input_hover', name: '输入框悬浮' }"
              placeholder="鼠标移入触发"
              style="width: 100%"
            />
            <div v-track:mouseenter="{ event: 'div_hover', name: 'div 悬浮' }" class="hover-box">
              鼠标移入此区域
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 修饰符测试 -->
      <el-col :xs="24" :sm="12" :lg="8">
        <el-card class="demo-card">
          <template #header>
            <span>修饰符</span>
          </template>
          <div class="btn-group">
            <el-button v-track.once="{ event: 'once_click', name: '只触发一次' }"
              >只触发一次</el-button
            >
            <el-button v-track.stop="{ event: 'stop_click', name: '阻止冒泡' }">阻止冒泡</el-button>
          </div>
        </el-card>
      </el-col>

      <!-- 对象配置测试 -->
      <el-col :xs="24" :sm="12" :lg="8">
        <el-card class="demo-card">
          <template #header>
            <span>带数据的对象配置</span>
          </template>
          <div class="btn-group">
            <el-button
              v-track="{
                event: 'buy_click',
                name: '购买商品',
                data: { productId: 1001, price: 99.9 },
              }"
              type="success"
            >
              购买商品
            </el-button>
            <el-button
              v-track="{
                event: 'share_click',
                name: '分享页面',
                data: { platform: 'wechat', url: currentUrl },
              }"
              type="info"
            >
              分享页面
            </el-button>
          </div>
        </el-card>
      </el-col>

      <!-- 动态值测试 -->
      <el-col :xs="24" :sm="12" :lg="8">
        <el-card class="demo-card">
          <template #header>
            <span>动态绑定</span>
          </template>
          <div class="btn-group">
            <el-select
              v-model="selectedEvent"
              placeholder="选择事件类型"
              style="width: 100%; margin-bottom: 12px"
            >
              <el-option label="查看详情" value="view_detail" />
              <el-option label="编辑内容" value="edit_content" />
              <el-option label="删除数据" value="delete_data" />
            </el-select>
            <el-button v-track="dynamicConfig" type="primary"
              >动态事件：{{ selectedEvent }}</el-button
            >
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 控制台输出提示 -->
    <el-card class="tip-card">
      <template #header>
        <span>调试说明</span>
      </template>
      <el-alert type="info" :closable="false">
        <p>1. 打开浏览器控制台（F12 → Console）</p>
        <p>2. 点击上方任意元素，应输出：[Track:Event] trigger → eventName eventLabel</p>
        <p>3. 如果启用了 Mock，服务端终端会输出：[Mock] Event Track: xxx</p>
        <p>4. 使用 .once 修饰符的按钮，点击一次后再次点击将不再触发</p>
      </el-alert>
    </el-card>
  </div>
</template>

<script setup lang="ts">
const currentUrl = window.location.href

const selectedEvent = ref('view_detail')

const dynamicConfig = computed(() => ({
  event: selectedEvent.value,
  name:
    selectedEvent.value === 'view_detail'
      ? '查看详情'
      : selectedEvent.value === 'edit_content'
        ? '编辑内容'
        : '删除数据',
  data: { action: selectedEvent.value, time: Date.now() },
}))
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
}

h1 {
  margin: 0 0 8px;
  font-size: 22px;
  color: var(--text-h);
}

.desc {
  margin: 0 0 20px;
  font-size: 14px;
  color: var(--text-light);
}

.demo-card {
  margin-bottom: 20px;

  :deep(.el-card__header) {
    font-weight: 500;
    color: var(--text-h);
  }
}

.btn-group {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.native-btn {
  padding: 8px 16px;
  border: 1px solid var(--accent);
  border-radius: 4px;
  background: var(--accent);
  color: #fff;
  cursor: pointer;
  font-size: 14px;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.85;
  }
}

.native-box {
  padding: 8px 16px;
  border: 2px dashed var(--border);
  border-radius: 4px;
  background: var(--bg);
  color: var(--text);
  cursor: pointer;
  font-size: 14px;

  &:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
}

.native-text {
  padding: 4px 8px;
  color: var(--accent);
  cursor: pointer;
  text-decoration: underline;

  &:hover {
    opacity: 0.8;
  }
}

.hover-box {
  width: 100%;
  padding: 20px;
  text-align: center;
  border: 2px dashed var(--border);
  border-radius: 8px;
  background: var(--bg);
  color: var(--text);
  cursor: default;
  transition: all 0.2s;

  &:hover {
    border-color: var(--accent);
    color: var(--accent);
    background: var(--panel-bg);
  }
}

.tip-card {
  margin-top: 8px;

  :deep(.el-card__header) {
    font-weight: 500;
    color: var(--text-h);
  }

  p {
    margin: 4px 0;
    line-height: 1.6;
  }
}
</style>
