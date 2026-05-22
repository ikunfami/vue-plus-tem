const PREFIX = 'vue_plus'

function getKey(key: string) {
  return `${PREFIX}_${key}`
}

interface StorageData<T> {
  value: T
  expire: number | null
}

/**
 * 设置本地存储
 * @param key 关键字
 * @param value 值
 * @param expire 过期时间：数字表示毫秒数，Date 表示到期时间，不传则永久存储
 */
export function setStorage<T>(key: string, value: T, expire?: number | Date) {
  const data: StorageData<T> = {
    value,
    expire:
      expire !== undefined
        ? typeof expire === 'number'
          ? Date.now() + expire
          : expire.getTime()
        : null,
  }
  localStorage.setItem(getKey(key), JSON.stringify(data))
}

/**
 * 获取本地存储
 * @param key 关键字
 * @returns 值，已过期或不存在则返回 null
 */
export function getStorage<T>(key: string): T | null {
  const raw = localStorage.getItem(getKey(key))
  if (!raw) return null

  try {
    const data = JSON.parse(raw) as StorageData<T>
    if (data.expire !== null && Date.now() > data.expire) {
      localStorage.removeItem(getKey(key))
      return null
    }
    return data.value
  } catch {
    return null
  }
}

/**
 * 移除本地存储
 * @param key 关键字
 */
export function removeStorage(key: string) {
  localStorage.removeItem(getKey(key))
}

/**
 * 清空所有本地存储（仅限当前前缀的数据）
 */
export function clearStorage() {
  const keys: string[] = []
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k && k.startsWith(`${PREFIX}_`)) {
      keys.push(k)
    }
  }
  keys.forEach((k) => localStorage.removeItem(k))
}
