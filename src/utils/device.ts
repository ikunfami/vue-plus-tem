/**
 * 设备信息工具
 * 从 navigator.userAgent / userAgentData 解析浏览器、操作系统、品牌、型号等信息
 */

/**
 * 解析后的设备信息
 */
export interface ParsedDeviceInfo {
  /** 设备名称，如 "Windows PC" / "iPhone" / "Samsung Galaxy" */
  name: string
  /** 设备品牌，如 "Apple" / "Samsung" / "Xiaomi" */
  brand: string
  /** 设备型号，如 "iPhone 15 Pro" / "SM-S918B" */
  model: string
  /** 设备类型：pc 或 mobile */
  type: 'pc' | 'mobile'
  /** 操作系统，如 "Windows 11" / "iOS 17" / "Android 14" */
  os: string
  /** 浏览器名称及版本，如 "Chrome 125" / "Safari 17" */
  browser: string
  /** CPU 逻辑核心数 */
  cpuCores: number
  /** 设备内存大小（GB），浏览器不支持时返回 null */
  memoryGB: number | null
}

/**
 * 从 navigator.userAgentData 获取设备型号（Chrome/Edge 支持）
 * 注意：userAgentData.brands 返回的是浏览器品牌，不是设备品牌，
 * 只有 getHighEntropyValues(['model']) 才可能获取设备型号
 */
async function getDeviceModelFromClientHints(): Promise<string> {
  const uad = (navigator as any).userAgentData
  if (!uad) return ''

  try {
    const highEntropy = await uad.getHighEntropyValues?.(['model', 'platformVersion'])
    if (highEntropy?.model) return highEntropy.model as string
  } catch {
    // 忽略权限错误
  }

  return ''
}

/**
 * 从 userAgent 字符串提取 Android 品牌和型号
 * @param ua - navigator.userAgent 字符串
 * @returns 解析出的 brand 和 model
 */
function parseAndroidBrandModel(ua: string): { brand: string; model: string } {
  const uaLower = ua.toLowerCase()
  let brand = ''
  let model = ''

  // 常见品牌关键词匹配
  const brandMap: Record<string, string> = {
    samsung: 'Samsung',
    xiaomi: 'Xiaomi',
    redmi: 'Redmi',
    huawei: 'Huawei',
    honor: 'Honor',
    oppo: 'OPPO',
    vivo: 'vivo',
    oneplus: 'OnePlus',
    realme: 'realme',
    sony: 'Sony',
    nokia: 'Nokia',
    motorola: 'Motorola',
    lg: 'LG',
    htc: 'HTC',
    asus: 'ASUS',
    lenovo: 'Lenovo',
  }

  for (const [key, value] of Object.entries(brandMap)) {
    if (uaLower.includes(key)) {
      brand = value
      break
    }
  }

  // Android 型号通常在括号中，如 (Linux; Android 14; SM-S918B)
  const androidMatch = ua.match(/\([^)]*Android[^;]*;[^)]*;\s*([^;)]+)/)
  if (androidMatch) {
    const candidate = androidMatch[1].trim()
    // 排除常见的非型号字符串
    if (!/^Mobile|Tablet|Windows|Macintosh|Linux|AppleWebKit/i.test(candidate)) {
      model = candidate
    }
  }

  // 小米特殊处理
  if (!model && uaLower.includes('miui')) {
    const miuiMatch = ua.match(/MIUI[/\s]+(\d+[^;)\s]*)/)
    model = miuiMatch ? `MIUI ${miuiMatch[1]}` : 'Xiaomi Device'
  }

  // Samsung 特殊处理
  if (!model && brand === 'Samsung') {
    const smMatch = ua.match(/SM-[A-Za-z0-9]+/)
    if (smMatch) model = smMatch[0]
  }

  return { brand, model }
}

/**
 * 异步解析当前设备的完整信息
 * 综合使用 navigator.userAgentData（Client Hints）和 navigator.userAgent
 * @returns 包含名称、品牌、型号、系统、浏览器、硬件信息的设备对象
 */
export async function parseDeviceInfo(): Promise<ParsedDeviceInfo> {
  const ua = navigator.userAgent
  const uaLower = ua.toLowerCase()

  // 优先尝试 Client Hints 获取设备型号（仅限移动设备有效）
  let brand = ''
  let model = ''
  const hintsModel = await getDeviceModelFromClientHints()
  if (hintsModel) {
    model = hintsModel
  }

  // 检测操作系统
  let os = 'Unknown'
  if (uaLower.includes('windows nt 10.0')) os = 'Windows 10/11'
  else if (uaLower.includes('windows nt 6.3')) os = 'Windows 8.1'
  else if (uaLower.includes('windows nt 6.2')) os = 'Windows 8'
  else if (uaLower.includes('windows nt 6.1')) os = 'Windows 7'
  else if (uaLower.includes('macintosh') || uaLower.includes('mac os x')) {
    const match = ua.match(/Mac OS X (\d+[._]\d+)/)
    os = match ? `macOS ${match[1].replace('_', '.')}` : 'macOS'
  } else if (uaLower.includes('iphone')) {
    const match = ua.match(/OS (\d+_\d+)/)
    os = match ? `iOS ${match[1].replace('_', '.')}` : 'iOS'
  } else if (uaLower.includes('ipad')) {
    const match = ua.match(/OS (\d+_\d+)/)
    os = match ? `iPadOS ${match[1].replace('_', '.')}` : 'iPadOS'
  } else if (uaLower.includes('android')) {
    const match = ua.match(/Android (\d+\.?\d*)/)
    os = match ? `Android ${match[1]}` : 'Android'
  } else if (uaLower.includes('linux')) os = 'Linux'

  // 检测浏览器
  let browser = 'Unknown'
  if (uaLower.includes('edg/')) {
    const match = ua.match(/Edg\/(\d+)/)
    browser = match ? `Edge ${match[1]}` : 'Edge'
  } else if (uaLower.includes('opr/') || uaLower.includes('opera')) {
    const match = ua.match(/(?:OPR|Opera)\/(\d+)/)
    browser = match ? `Opera ${match[1]}` : 'Opera'
  } else if (uaLower.includes('chrome') && !uaLower.includes('edg/')) {
    const match = ua.match(/Chrome\/(\d+)/)
    browser = match ? `Chrome ${match[1]}` : 'Chrome'
  } else if (uaLower.includes('safari') && !uaLower.includes('chrome')) {
    const match = ua.match(/Version\/(\d+)/)
    browser = match ? `Safari ${match[1]}` : 'Safari'
  } else if (uaLower.includes('firefox')) {
    const match = ua.match(/Firefox\/(\d+)/)
    browser = match ? `Firefox ${match[1]}` : 'Firefox'
  }

  // 检测设备类型
  const isMobile = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(uaLower)
  const type: 'pc' | 'mobile' = isMobile ? 'mobile' : 'pc'

  // 设备名称、品牌、型号
  let name = 'Unknown Device'

  if (uaLower.includes('iphone')) {
    name = 'iPhone'
    brand = 'Apple'
    model = model || 'iPhone'
  } else if (uaLower.includes('ipad')) {
    name = 'iPad'
    brand = 'Apple'
    model = model || 'iPad'
  } else if (uaLower.includes('android')) {
    const androidInfo = parseAndroidBrandModel(ua)
    brand = brand || androidInfo.brand
    model = model || androidInfo.model
    name = brand ? `${brand} ${model || 'Phone'}` : 'Android Phone'
  } else if (uaLower.includes('macintosh') || uaLower.includes('mac os x')) {
    name = 'Mac'
    brand = 'Apple'
    model = model || 'Mac'
  } else if (uaLower.includes('windows')) {
    name = 'Windows PC'
    brand = ''
    model = ''
  } else if (uaLower.includes('linux')) {
    name = 'Linux PC'
    brand = ''
    model = ''
  }

  // 硬件信息
  const cpuCores = navigator.hardwareConcurrency || 0
  const memoryGB = (navigator as any).deviceMemory || null

  return { name, brand, model, type, os, browser, cpuCores, memoryGB }
}

/**
 * 同步解析 userAgent（旧版兼容，不含 Client Hints）
 * @param ua - 要解析的 userAgent 字符串，默认使用当前浏览器的 navigator.userAgent
 * @returns 基础设备信息（不含品牌、型号、硬件信息）
 */
export function parseUserAgent(
  ua = navigator.userAgent
): Omit<ParsedDeviceInfo, 'brand' | 'model' | 'cpuCores' | 'memoryGB'> {
  const info = parseDeviceInfoSync(ua)
  return {
    name: info.name,
    type: info.type,
    os: info.os,
    browser: info.browser,
  }
}

/**
 * 同步解析 userAgent 的内部实现
 * @param ua - userAgent 字符串
 * @returns 完整 ParsedDeviceInfo（品牌型号等字段为空）
 */
function parseDeviceInfoSync(ua: string): ParsedDeviceInfo {
  const uaLower = ua.toLowerCase()

  let os = 'Unknown'
  if (uaLower.includes('windows nt 10.0')) os = 'Windows 10/11'
  else if (uaLower.includes('macintosh') || uaLower.includes('mac os x')) os = 'macOS'
  else if (uaLower.includes('iphone')) os = 'iOS'
  else if (uaLower.includes('ipad')) os = 'iPadOS'
  else if (uaLower.includes('android')) os = 'Android'
  else if (uaLower.includes('linux')) os = 'Linux'

  let browser = 'Unknown'
  if (uaLower.includes('edg/')) browser = 'Edge'
  else if (uaLower.includes('opr/') || uaLower.includes('opera')) browser = 'Opera'
  else if (uaLower.includes('chrome') && !uaLower.includes('edg/')) browser = 'Chrome'
  else if (uaLower.includes('safari') && !uaLower.includes('chrome')) browser = 'Safari'
  else if (uaLower.includes('firefox')) browser = 'Firefox'

  const isMobile = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(uaLower)
  const type: 'pc' | 'mobile' = isMobile ? 'mobile' : 'pc'

  let name = 'Unknown Device'
  if (uaLower.includes('iphone')) name = 'iPhone'
  else if (uaLower.includes('ipad')) name = 'iPad'
  else if (uaLower.includes('android')) name = 'Android Phone'
  else if (uaLower.includes('macintosh') || uaLower.includes('mac os x')) name = 'Mac'
  else if (uaLower.includes('windows')) name = 'Windows PC'
  else if (uaLower.includes('linux')) name = 'Linux PC'

  return { name, brand: '', model: '', type, os, browser, cpuCores: 0, memoryGB: null }
}

/**
 * 获取当前时间的格式化字符串
 * @returns "YYYY-MM-DD HH:mm:ss" 格式的时间字符串
 */
export function getCurrentTime(): string {
  const now = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
}

/**
 * 通过公共 API 获取 IP 和地理位置
 * 使用 ipapi.co（免费，无需 key，有速率限制）
 * @returns 包含 ip 和 location 的对象，失败时返回 "未知" / "未知位置"
 */
export async function fetchIpLocation(): Promise<{
  ip: string
  location: string
}> {
  try {
    const res = await fetch('https://ipapi.co/json/', {
      method: 'GET',
      mode: 'cors',
    })
    if (!res.ok) throw new Error('fetch failed')
    const data = await res.json()
    const location = data.city
      ? `${data.city}${data.region ? ' ' + data.region : ''}`
      : data.country_name || '未知位置'
    return { ip: data.ip || '未知', location }
  } catch {
    return { ip: '未知', location: '未知位置' }
  }
}
