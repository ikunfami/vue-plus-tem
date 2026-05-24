<template>
  <div class="page-container">
    <h2 class="page-title">水印组件</h2>

    <!-- 基础文字水印 -->
    <el-card class="watermark-card">
      <template #header>
        <span>基础文字水印</span>
      </template>
      <Watermark text="Art Design Pro" :gap-x="300" :gap-y="180" :font-size="16">
        <div class="watermark-content scrollable-content">
          <h3>项目介绍</h3>
          <p>
            VuePlusTemplate 是一个基于 Vue 3 + TypeScript + Vite 构建的后台管理模板。 集成了 Element
            Plus、Pinia、Vue Router、Axios 等主流技术栈，
            提供了完整的权限管理、动态路由、多主题切换、国际化支持等特性。
          </p>
          <p>
            该模板采用模块化设计，代码结构清晰，易于扩展和维护。
            内置了丰富的示例页面和组件，包括表单、表格、图表、水印等常用功能，
            可以帮助开发者快速搭建企业级后台管理系统。
          </p>
          <p>
            技术亮点：使用 Composition API 编写组件逻辑，配合 &lt;script setup&gt; 语法糖，
            代码更加简洁直观。通过 unplugin-auto-import 和 unplugin-vue-components 实现 API
            和组件的自动导入， 减少样板代码。使用 Pinia 进行状态管理，并配合
            pinia-plugin-persistedstate 实现状态持久化。
          </p>
          <p>
            样式方案采用 SCSS 预处理器，定义了一套 CSS 变量体系， 支持 light / dark / auto
            三种主题模式的实时切换。 布局系统提供了 left-top-bottom、top-bottom、top-left-right
            三种布局方式， 满足不同场景的使用需求。
          </p>
          <p>
            路由系统基于 Vue Router 4，支持静态路由和动态路由两种模式。
            动态路由根据用户角色从后端获取菜单数据，自动生成路由配置并渲染侧边栏菜单。
            路由守卫中实现了登录鉴权、权限校验、动态标题设置等功能。
          </p>
          <p>
            HTTP 请求层使用 Axios 封装，统一处理请求拦截、响应拦截、错误提示和 Token 刷新。 提供了
            get、post、put、del 等便捷方法，支持泛型类型推断。
          </p>
          <p>
            VuePlusTemplate 是一个基于 Vue 3 + TypeScript + Vite 构建的后台管理模板。 集成了 Element
            Plus、Pinia、Vue Router、Axios 等主流技术栈，
            提供了完整的权限管理、动态路由、多主题切换、国际化支持等特性。
          </p>
          <p>
            该模板采用模块化设计，代码结构清晰，易于扩展和维护。
            内置了丰富的示例页面和组件，包括表单、表格、图表、水印等常用功能，
            可以帮助开发者快速搭建企业级后台管理系统。
          </p>
          <p>
            技术亮点：使用 Composition API 编写组件逻辑，配合 &lt;script setup&gt; 语法糖，
            代码更加简洁直观。通过 unplugin-auto-import 和 unplugin-vue-components 实现 API
            和组件的自动导入， 减少样板代码。使用 Pinia 进行状态管理，并配合
            pinia-plugin-persistedstate 实现状态持久化。
          </p>
          <p>
            样式方案采用 SCSS 预处理器，定义了一套 CSS 变量体系， 支持 light / dark / auto
            三种主题模式的实时切换。 布局系统提供了 left-top-bottom、top-bottom、top-left-right
            三种布局方式， 满足不同场景的使用需求。
          </p>
          <p>
            路由系统基于 Vue Router 4，支持静态路由和动态路由两种模式。
            动态路由根据用户角色从后端获取菜单数据，自动生成路由配置并渲染侧边栏菜单。
            路由守卫中实现了登录鉴权、权限校验、动态标题设置等功能。
          </p>
          <p>
            HTTP 请求层使用 Axios 封装，统一处理请求拦截、响应拦截、错误提示和 Token 刷新。 提供了
            get、post、put、del 等便捷方法，支持泛型类型推断。
          </p>
          <p>
            VuePlusTemplate 是一个基于 Vue 3 + TypeScript + Vite 构建的后台管理模板。 集成了 Element
            Plus、Pinia、Vue Router、Axios 等主流技术栈，
            提供了完整的权限管理、动态路由、多主题切换、国际化支持等特性。
          </p>
          <p>
            该模板采用模块化设计，代码结构清晰，易于扩展和维护。
            内置了丰富的示例页面和组件，包括表单、表格、图表、水印等常用功能，
            可以帮助开发者快速搭建企业级后台管理系统。
          </p>
          <p>
            技术亮点：使用 Composition API 编写组件逻辑，配合 &lt;script setup&gt; 语法糖，
            代码更加简洁直观。通过 unplugin-auto-import 和 unplugin-vue-components 实现 API
            和组件的自动导入， 减少样板代码。使用 Pinia 进行状态管理，并配合
            pinia-plugin-persistedstate 实现状态持久化。
          </p>
          <p>
            样式方案采用 SCSS 预处理器，定义了一套 CSS 变量体系， 支持 light / dark / auto
            三种主题模式的实时切换。 布局系统提供了 left-top-bottom、top-bottom、top-left-right
            三种布局方式， 满足不同场景的使用需求。
          </p>
          <p>
            路由系统基于 Vue Router 4，支持静态路由和动态路由两种模式。
            动态路由根据用户角色从后端获取菜单数据，自动生成路由配置并渲染侧边栏菜单。
            路由守卫中实现了登录鉴权、权限校验、动态标题设置等功能。
          </p>
          <p>
            HTTP 请求层使用 Axios 封装，统一处理请求拦截、响应拦截、错误提示和 Token 刷新。 提供了
            get、post、put、del 等便捷方法，支持泛型类型推断。
          </p>
        </div>
      </Watermark>
    </el-card>

    <!-- 多行文字水印 -->
    <el-card class="watermark-card">
      <template #header>
        <span>多行文字水印</span>
      </template>
      <Watermark
        :text="['Art Design Pro', '专注用户体验，视觉设计']"
        :gap-x="400"
        :gap-y="180"
        :font-size="16"
      >
        <div class="watermark-content" />
      </Watermark>
    </el-card>

    <!-- 图片水印 -->
    <el-card class="watermark-card">
      <template #header>
        <span>图片水印</span>
      </template>
      <Watermark
        image="https://element-plus.org/images/element-plus-logo.svg"
        :image-width="120"
        :image-height="32"
        :gap-x="240"
        :gap-y="120"
        :rotate="-15"
        :opacity="0.3"
      >
        <div class="watermark-content" />
      </Watermark>
    </el-card>

    <!-- 指令水印 -->
    <el-card class="watermark-card">
      <template #header>
        <span>指令水印（v-watermark）</span>
      </template>
      <div
        v-watermark="{
          text: '指令水印 Demo',
          gapX: 300,
          gapY: 180,
          fontSize: 16,
          rotate: -30,
          color: 'rgba(0, 0, 0, 0.08)',
        }"
        class="watermark-content"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import Watermark from '@/components/System/Watermark/index.vue'
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
}

.page-title {
  margin: 0 0 20px;
  font-size: 20px;
  font-weight: 500;
  color: var(--text-h);
}

.watermark-card {
  margin-bottom: 20px;

  :deep(.el-card__header) {
    font-weight: 500;
    color: var(--text-h);
  }
}

.watermark-content {
  height: 240px;
  background: var(--bg);
  border-radius: 4px;
}

.scrollable-content {
  overflow-y: auto;
  padding: 20px;

  h3 {
    margin: 0 0 12px;
    font-size: 16px;
    color: var(--text-h);
  }

  p {
    margin: 0 0 12px;
    font-size: 14px;
    line-height: 1.8;
    color: var(--text);
    text-indent: 2em;

    &:last-child {
      margin-bottom: 0;
    }
  }
}
</style>
