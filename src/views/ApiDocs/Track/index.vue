<template>
  <div class="page-container">
    <h1>埋点模块 API</h1>
    <p class="desc">本文档描述前端埋点模块的 API 接口、类型定义与工具函数使用方式。</p>

    <!-- 接口卡片 -->
    <el-card class="doc-card">
      <template #header>
        <div class="card-header">
          <span class="method-tag post">POST</span>
          <span>批量提交埋点记录</span>
        </div>
      </template>

      <div class="section">
        <div class="section-title">接口签名</div>
        <pre
          class="code-block"
        ><code>function submitTrack(data: SubmitTrackParams): Promise&lt;void&gt;</code></pre>
      </div>

      <div class="section">
        <div class="section-title">请求参数</div>
        <el-table :data="trackRecordFields" border stripe size="small" class="param-table">
          <el-table-column prop="field" label="字段" width="140" />
          <el-table-column prop="type" label="类型" width="180" />
          <el-table-column prop="required" label="必填" width="80">
            <template #default="{ row }">
              <el-tag v-if="row.required" type="danger" size="small">是</el-tag>
              <el-tag v-else type="info" size="small">否</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="desc" label="说明" />
        </el-table>
      </div>

      <div class="section">
        <div class="section-title">返回说明</div>
        <div class="return-desc">
          <p>接口返回 <code>Promise&lt;void&gt;</code>，成功时无返回值。</p>
          <p>
            底层通过 <code>POST /track/submit</code> 发送数据，请求体格式为
            <code>{ records: TrackRecord[] }</code>。
          </p>
          <p>发送失败时记录会自动缓存到 localStorage，待下次页面切换或初始化时批量补发。</p>
        </div>
      </div>
    </el-card>

    <!-- 类型定义 -->
    <el-card class="doc-card">
      <template #header>
        <div class="card-header">
          <span>类型定义</span>
        </div>
      </template>
      <pre
        class="code-block type-def"
      ><code><span class="token-keyword">interface</span> <span class="token-type">TrackRecord</span> {
  id: <span class="token-type">string</span>
  event?: <span class="token-type">string</span>          <span class="token-comment">// 事件标识</span>
  name?: <span class="token-type">string</span>            <span class="token-comment">// 事件名称</span>
  path?: <span class="token-type">string</span>            <span class="token-comment">// 路由路径</span>
  fullPath?: <span class="token-type">string</span>        <span class="token-comment">// 完整路径</span>
  query?: <span class="token-type">string</span>           <span class="token-comment">// 查询参数 JSON</span>
  fromPath?: <span class="token-type">string</span>        <span class="token-comment">// 来源页面</span>
  title?: <span class="token-type">string</span>           <span class="token-comment">// 页面标题</span>
  target?: <span class="token-type">string</span>          <span class="token-comment">// 目标元素标签</span>
  data?: <span class="token-type">string</span>            <span class="token-comment">// 附加数据 JSON</span>
  enterTime?: <span class="token-type">number</span>       <span class="token-comment">// 页面进入时间戳</span>
  leaveTime?: <span class="token-type">number</span>       <span class="token-comment">// 页面离开时间戳</span>
  duration?: <span class="token-type">number</span>        <span class="token-comment">// 停留时长(ms)</span>
  clickTime?: <span class="token-type">number</span>       <span class="token-comment">// 点击时间戳</span>
  userId?: <span class="token-type">string | number</span> <span class="token-comment">// 用户ID</span>
}

<span class="token-keyword">interface</span> <span class="token-type">SubmitTrackParams</span> {
  records: <span class="token-type">TrackRecord[]</span>
}

<span class="token-keyword">interface</span> <span class="token-type">TrackEventConfig</span> {
  event: <span class="token-type">string</span>
  name?: <span class="token-type">string</span>
  data?: <span class="token-type">Record&lt;string, unknown&gt;</span>
}</code></pre>
    </el-card>

    <!-- 相关工具函数 -->
    <el-card class="doc-card">
      <template #header>
        <div class="card-header">
          <span>相关工具函数</span>
          <span class="sub-title">src/utils/track.ts</span>
        </div>
      </template>
      <div class="tool-list">
        <div v-for="tool in tools" :key="tool.name" class="tool-item">
          <div class="tool-header">
            <code class="tool-name">{{ tool.name }}</code>
            <el-tag size="small" :type="tool.tagType">{{ tool.tag }}</el-tag>
          </div>
          <p class="tool-desc">{{ tool.desc }}</p>
        </div>
      </div>
    </el-card>

    <!-- 使用示例 -->
    <el-card class="doc-card">
      <template #header>
        <div class="card-header">
          <span>使用示例</span>
        </div>
      </template>
      <pre
        class="code-block"
      ><code><span class="token-comment">// 1. 初始化埋点系统（通常在应用入口调用）</span>
<span class="token-keyword">import</span> { initTracking } <span class="token-keyword">from</span> <span class="token-string">'@/utils/track'</span>

initTracking(userId)

<span class="token-comment">// 2. 记录页面进入（通常在路由守卫中调用）</span>
<span class="token-keyword">import</span> { trackEnter } <span class="token-keyword">from</span> <span class="token-string">'@/utils/track'</span>

trackEnter(
  { path: <span class="token-string">'/dashboard'</span>, fullPath: <span class="token-string">'/dashboard?page=1'</span> },
  <span class="token-string">'数据仪表盘'</span>,
  userId
)

<span class="token-comment">// 3. 记录点击事件</span>
<span class="token-keyword">import</span> { trackEvent } <span class="token-keyword">from</span> <span class="token-string">'@/utils/track'</span>

trackEvent({
  event: <span class="token-string">'buy_click'</span>,
  name: <span class="token-string">'购买商品'</span>,
  target: <span class="token-string">'button'</span>,
  data: { productId: <span class="token-number">1001</span>, price: <span class="token-number">99.9</span> }
})

<span class="token-comment">// 4. 页面关闭前结算并发送（已自动注册在 initTracking 中）</span>
<span class="token-keyword">import</span> { trackLeaveAndFlush } <span class="token-keyword">from</span> <span class="token-string">'@/utils/track'</span>

<span class="token-comment">// window.addEventListener('beforeunload', trackLeaveAndFlush)</span>

<span class="token-comment">// 5. 手动触发批量发送</span>
<span class="token-keyword">import</span> { flushPending } <span class="token-keyword">from</span> <span class="token-string">'@/utils/track'</span>

<span class="token-keyword">await</span> flushPending()</code></pre>
    </el-card>
  </div>
</template>

<script setup lang="ts">
const trackRecordFields = [
  { field: 'id', type: 'string', required: true, desc: '唯一标识' },
  { field: 'event', type: 'string', required: false, desc: '事件标识（事件埋点时使用）' },
  { field: 'name', type: 'string', required: false, desc: '事件名称/描述' },
  { field: 'path', type: 'string', required: false, desc: '路由路径（如 /user/list）' },
  { field: 'fullPath', type: 'string', required: false, desc: '完整路径（含查询参数）' },
  { field: 'query', type: 'string', required: false, desc: '查询参数 JSON 字符串' },
  { field: 'fromPath', type: 'string', required: false, desc: '来源页面路径' },
  { field: 'title', type: 'string', required: false, desc: '页面标题' },
  { field: 'target', type: 'string', required: false, desc: '目标元素标签' },
  { field: 'data', type: 'string', required: false, desc: '附加数据 JSON 字符串' },
  { field: 'enterTime', type: 'number', required: false, desc: '页面进入时间戳' },
  { field: 'leaveTime', type: 'number', required: false, desc: '页面离开时间戳' },
  { field: 'duration', type: 'number', required: false, desc: '停留时长（ms）' },
  { field: 'clickTime', type: 'number', required: false, desc: '点击时间戳（事件埋点）' },
  { field: 'userId', type: 'string | number', required: false, desc: '用户ID' },
]

const tools = [
  {
    name: 'initTracking(userId?)',
    tag: '初始化',
    tagType: 'success' as const,
    desc: '初始化埋点系统。结算上次未完成的记录、补发待发送记录，并注册 beforeunload 监听。',
  },
  {
    name: 'trackEnter(options, title, userId?)',
    tag: '页面进入',
    tagType: 'primary' as const,
    desc: '记录页面进入。自动结算上一个页面的停留时长，并将上一页记录加入待发送队列。',
  },
  {
    name: 'trackEvent(options)',
    tag: '事件埋点',
    tagType: 'warning' as const,
    desc: '记录点击事件埋点。事件埋点直接实时发送，失败时自动缓存到 localStorage。',
  },
  {
    name: 'trackLeaveAndFlush()',
    tag: '页面离开',
    tagType: 'danger' as const,
    desc: '页面关闭前结算当前页面停留时长，并使用 sendBeacon / 同步 XHR 批量发送所有记录。',
  },
  {
    name: 'flushPending()',
    tag: '批量发送',
    tagType: 'info' as const,
    desc: '发送所有待发送记录。成功后清空缓存，失败时保留记录等待下次补发。',
  },
]
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
  max-width: 1100px;
}

h1 {
  margin: 0 0 8px;
  font-size: 26px;
  font-weight: 600;
  color: var(--text-h);
}

.desc {
  margin: 0 0 24px;
  font-size: 14px;
  color: var(--text);
  line-height: 1.6;
}

.doc-card {
  margin-bottom: 20px;

  :deep(.el-card__header) {
    padding: 14px 20px;
    font-weight: 500;
    color: var(--text-h);
    background: var(--panel-bg);
  }
}

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;

  .method-tag {
    display: inline-block;
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 600;
    font-family: var(--mono);
    color: #fff;

    &.post {
      background: #10b981;
    }
  }

  .sub-title {
    margin-left: auto;
    font-size: 13px;
    color: var(--text);
    font-weight: 400;
    font-family: var(--mono);
  }
}

.section {
  margin-bottom: 20px;

  &:last-child {
    margin-bottom: 0;
  }
}

.section-title {
  font-size: 15px;
  font-weight: 500;
  color: var(--text-h);
  margin-bottom: 10px;
  padding-left: 8px;
  border-left: 3px solid var(--accent);
}

.code-block {
  margin: 0;
  padding: 16px;
  border-radius: 8px;
  background: var(--code-bg);
  border: 1px solid var(--border);
  font-family: var(--mono);
  font-size: 13px;
  line-height: 1.7;
  overflow-x: auto;
  color: var(--text-h);

  code {
    font-family: inherit;
    background: transparent;
    padding: 0;
    border-radius: 0;
  }
}

.type-def {
  .token-keyword {
    color: #c586c0;
  }

  .token-type {
    color: #4ec9b0;
  }

  .token-comment {
    color: #6a9955;
  }

  .token-string {
    color: #ce9178;
  }

  .token-number {
    color: #b5cea8;
  }
}

.return-desc {
  font-size: 14px;
  line-height: 1.8;
  color: var(--text);

  p {
    margin: 4px 0;
  }

  code {
    font-family: var(--mono);
    font-size: 12px;
    padding: 2px 6px;
    border-radius: 4px;
    background: var(--code-bg);
    color: var(--text-h);
    border: 1px solid var(--border);
  }
}

.param-table {
  :deep(th) {
    background: var(--panel-bg);
    color: var(--text-h);
    font-weight: 500;
  }

  :deep(td) {
    color: var(--text);
  }
}

.tool-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.tool-item {
  padding: 14px 16px;
  border-radius: 8px;
  background: var(--bg);
  border: 1px solid var(--border);
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: var(--shadow);
  }
}

.tool-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.tool-name {
  font-family: var(--mono);
  font-size: 13px;
  font-weight: 600;
  color: var(--text-h);
  background: transparent;
}

.tool-desc {
  margin: 0;
  font-size: 13px;
  color: var(--text);
  line-height: 1.6;
}

:root.dark {
  .type-def {
    .token-keyword {
      color: #c586c0;
    }

    .token-type {
      color: #4ec9b0;
    }

    .token-comment {
      color: #6a9955;
    }

    .token-string {
      color: #ce9178;
    }

    .token-number {
      color: #b5cea8;
    }
  }
}
</style>
