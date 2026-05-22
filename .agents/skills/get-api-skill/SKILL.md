---
name: GET-API
description: 传入Apifox URL和文件夹名，自动拉取接口，不存在则创建文件夹，已存在则追加API，生成index.js + useGapi.js，使用真实当前时间，中文无乱码
---

# GET-API 接口生成指令

## 调用格式

```

GET-API ApifoxOpenAPI地址 文件夹名

```

## 示例

```

GET-API http://127.0.0.1:4523/export/openapi/2?version=3.0 bkname

```

## 核心功能

1. 支持传入任意 Apifox OpenAPI 地址
2. 支持自定义文件夹名称
3. 文件夹不存在 → 自动创建
4. 文件夹已存在 → 不覆盖，直接在原文件追加API
5. 自动去重，不重复生成相同接口
6. **强制使用系统当前真实时间**，格式：YYYY-MM-DD HH:mm:ss
7. 强制 UTF-8 编码，中文不乱码
8. 自动生成 index.js + useGapi.js

## 生成目录

```

src/api/文件夹名/
├── index.js # 基础接口（追加模式）
└── useGapi.js # 封装接口（追加模式）

```

---

# 一、index.js 生成模板（必须使用真实当前时间）

```js
import request from "@/utils/request";

// {url} - {接口名称} 【真实当前时间】
export function {函数名}(data) {
  return request({
    url: "{url}",
    method: "{method}",
    data: data,
  });
}
```

---

# 二、useGapi.js 生成模板（必须使用真实当前时间）

```js
import {
  {函数名},
} from "./index.js";

// {url} {接口名称} 【真实当前时间】
async function {函数名}Api(data) {
  try {
    const res = await {函数名}(data);
    const backData = res?.data ?? {};
    return backData;
  } catch (err) {
    console.error("{url} {接口名称} 出错：", err);
    return {};
  }
}

export {
  {函数名}Api,
};
```

---

# 三、强制执行规则（AI 必须严格遵守）

1. **时间必须获取当前系统真实时间**
   格式严格为：YYYY-MM-DD HH:mm:ss
   禁止使用固定示例时间（如 2026-05-08 09:19:09）

2. 文件夹判断
   - 不存在：创建文件夹 + 新建 index.js、useGapi.js
   - 已存在：不覆盖，在文件末尾追加接口

3. 自动去重
   - 若函数名已存在，不再重复生成

4. 请求方式处理
   - POST → data
   - GET → params

5. 编码
   - 全程 UTF-8，中文不乱码

---

# 四、AI 必须严格执行的时间规则

```
**所有生成的接口注释时间，必须是执行命令时的真实当前时间，不允许使用任何固定假时间！**
格式示例（正确）：【2025-12-19 15:30:22】
格式示例（禁止）：【2026-05-08 09:19:09】
```
