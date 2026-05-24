import { driver } from '@/vendor/driverjs/driver.mjs'
import type { DriverConfig, Step } from '@/vendor/driverjs/driver.d'
import { useAppStore } from '@/store'
import { useUserStore } from '@/store/user'

export function useOnboarding() {
  const app = useAppStore()
  const user = useUserStore()

  /** 启动首次登录指引 */
  function startGuide() {
    // 仅新登录且未展示过指引的用户才触发
    if (!app.isNewLogin) return
    if (app.hasShownGuide && app.lastGuideUserId === user.userInfo.id) return

    // 延迟等待 DOM 稳定
    setTimeout(() => {
      const steps = buildSteps(app.layoutType)
      if (!steps.length) return

      const d = driver({
        animate: true,
        showProgress: true,
        allowClose: true,
        overlayColor: '#000',
        overlayOpacity: 0.65,
        stagePadding: 6,
        stageRadius: 8,
        popoverOffset: 12,
        showButtons: ['next', 'previous', 'close'],
        steps,
        onDestroyed: () => {
          // 标记已完成指引
          app.setHasShownGuide(true)
          app.setLastGuideUserId(user.userInfo.id)
          app.setIsNewLogin(false)
        },
      })

      d.drive()
    }, 800)
  }

  return { startGuide }
}

/** 根据布局类型构建指引步骤 */
function buildSteps(layoutType: string): Step[] {
  const isLtb = layoutType === 'left-top-bottom'
  const isTb = layoutType === 'top-bottom'
  const isTlr = layoutType === 'top-left-right'

  const steps: Step[] = []

  // Step 1: 欢迎
  steps.push({
    popover: {
      title: '欢迎使用 VuePlusTem 👋',
      description: '这里是系统管理后台，接下来将为您介绍核心操作区域，帮助您快速上手。',
      side: 'bottom',
      align: 'center',
    },
  })

  // Step 2: 菜单导航
  if (isLtb) {
    steps.push({
      element: '.layout-ltb > .sidebar',
      popover: {
        title: '侧边栏菜单',
        description: '左侧是系统导航菜单，点击可切换不同页面。支持折叠展开。',
        side: 'right',
        align: 'start',
      },
    })
  } else if (isTb) {
    steps.push({
      element: '.layout-tb > .topbar .menu',
      popover: {
        title: '顶部菜单',
        description: '顶部是系统导航菜单，点击可切换不同页面。',
        side: 'bottom',
        align: 'start',
      },
    })
  } else if (isTlr) {
    steps.push({
      element: '.layout-tlr > .topbar .top-menu',
      popover: {
        title: '一级菜单',
        description: '顶部是一级菜单，选择后左侧会显示对应的二级菜单。',
        side: 'bottom',
        align: 'start',
      },
    })
    steps.push({
      element: '.layout-tlr > .body > .sidebar',
      popover: {
        title: '二级菜单',
        description: '左侧是二级菜单，点击即可进入具体页面。',
        side: 'right',
        align: 'start',
      },
    })
  }

  // Step 3: 顶部功能区
  steps.push({
    element: '.top-nav-bar .nav-right',
    popover: {
      title: '顶部功能区',
      description: '这里提供全局搜索、快捷导航、刷新页面、消息通知、语言切换、主题切换等常用功能。',
      side: 'bottom',
      align: 'end',
    },
  })

  // Step 4: 标签栏
  steps.push({
    element: '.tag-view-container',
    popover: {
      title: '多标签栏',
      description: '已打开的页面会显示在这里，方便您在多个页面之间快速切换。',
      side: 'bottom',
      align: 'center',
    },
  })

  // Step 5: 面包屑（仅左侧布局有）
  if (isLtb) {
    const breadcrumb = document.querySelector('.top-nav-bar .nav-left')
    if (breadcrumb) {
      steps.push({
        element: '.top-nav-bar .nav-left',
        popover: {
          title: '面包屑导航',
          description: '显示当前页面的层级路径，点击可快速返回上级页面。',
          side: 'bottom',
          align: 'start',
        },
      })
    }
  }

  // Step 6: 完成
  steps.push({
    popover: {
      title: '指引完成 🎉',
      description:
        '您已了解系统核心操作。后续可在「个人设置」或点击右上角设置图标调整布局、主题等。祝您使用愉快！',
      side: 'bottom',
      align: 'center',
    },
  })

  return steps
}
