import { ref } from 'vue'
import { defineStore } from 'pinia'

export interface CustomIcon {
  name: string
  svg: string
  createTime: string
}

const CUSTOM_ICONS_KEY = 'vue_plus_custom_icons'

const loadCustomIcons = (): CustomIcon[] => {
  try {
    const raw = localStorage.getItem(CUSTOM_ICONS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

const saveCustomIcons = (icons: CustomIcon[]) => {
  localStorage.setItem(CUSTOM_ICONS_KEY, JSON.stringify(icons))
}

export const useCustomIconStore = defineStore('customIcon', () => {
  const customIcons = ref<CustomIcon[]>(loadCustomIcons())

  function addIcon(icon: CustomIcon) {
    customIcons.value.push(icon)
    saveCustomIcons(customIcons.value)
  }

  function removeIcon(name: string) {
    customIcons.value = customIcons.value.filter((i) => i.name !== name)
    saveCustomIcons(customIcons.value)
  }

  function updateName(oldName: string, newName: string) {
    const target = customIcons.value.find((i) => i.name === oldName)
    if (target) {
      target.name = newName
      saveCustomIcons(customIcons.value)
    }
  }

  return {
    customIcons,
    addIcon,
    removeIcon,
    updateName,
  }
})
