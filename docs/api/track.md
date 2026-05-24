# 埋点模块 API

路径：`src/api/track/`

## 接口列表

### 批量提交埋点记录

```typescript
function submitTrack(data: SubmitTrackParams): Promise<void>
```

用于批量上报页面访问和事件埋点数据。埋点数据通常在本地缓存，页面切换或关闭前批量发送。

**请求参数**：`SubmitTrackParams`

```typescript
interface SubmitTrackParams {
  records: TrackRecord[]
}
```

---

## 类型定义

### TrackRecord — 埋点记录项

```typescript
interface TrackRecord {
  /** 唯一标识 */
  id: string
  /** 事件标识（事件埋点时使用） */
  event?: string
  /** 事件名称/描述 */
  name?: string
  /** 路由路径（如 /user/list） */
  path?: string
  /** 完整路径（含查询参数，如 /user/list?page=1） */
  fullPath?: string
  /** 查询参数 JSON 字符串 */
  query?: string
  /** 来源页面路径 */
  fromPath?: string
  /** 页面标题 */
  title?: string
  /** 目标元素标签 */
  target?: string
  /** 附加数据 JSON 字符串 */
  data?: string
  /** 进入时间戳（页面访问） */
  enterTime?: number
  /** 离开时间戳 */
  leaveTime?: number
  /** 停留时长（ms） */
  duration?: number
  /** 点击时间戳（事件埋点） */
  clickTime?: number
  /** 用户ID */
  userId?: string | number
}
```

### TrackEventConfig — 事件埋点指令配置

```typescript
interface TrackEventConfig {
  /** 事件标识（必填） */
  event: string
  /** 事件名称/描述 */
  name?: string
  /** 附加数据 */
  data?: Record<string, unknown>
}
```

---

## 使用示例

```typescript
import { submitTrack } from '@/api'

// 批量提交埋点记录
await submitTrack({
  records: [
    {
      id: '1716512000000-abc123',
      path: '/dashboard',
      fullPath: '/dashboard',
      title: '仪表盘',
      enterTime: 1716512000000,
      leaveTime: 1716515600000,
      duration: 3600000,
      userId: '10001',
    },
    {
      id: '1716515600000-def456',
      event: 'button_click',
      name: '导出报表',
      target: 'el-button.export-btn',
      clickTime: 1716515600000,
      userId: '10001',
    },
  ],
})
```

---

## 相关工具

埋点数据的采集和发送逻辑封装在 `src/utils/track.ts` 中，提供以下功能：

- `trackEnter()` — 记录页面进入
- `trackEvent()` — 记录点击事件
- `trackLeaveAndFlush()` — 页面关闭前结算并发送
- `initTracking()` — 初始化埋点系统（补发上次未发送记录）
- `flushPending()` — 发送所有待发送记录

更多细节请参考 `src/utils/track.ts` 的 JSDoc 注释。
