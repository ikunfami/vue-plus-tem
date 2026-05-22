import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
import relativeTime from 'dayjs/plugin/relativeTime'
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore'
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter'
import weekOfYear from 'dayjs/plugin/weekOfYear'

dayjs.locale('zh-cn')
dayjs.extend(relativeTime)
dayjs.extend(isSameOrBefore)
dayjs.extend(isSameOrAfter)
dayjs.extend(weekOfYear)

export default dayjs

/**
 * 格式化日期
 * @param date 日期
 * @param format 格式，默认 YYYY-MM-DD HH:mm:ss
 */
export function formatDate(date?: string | number | Date, format = 'YYYY-MM-DD HH:mm:ss') {
  return dayjs(date).format(format)
}

/**
 * 获取相对时间
 * @param count 偏移数量，正数=之后，负数=之前，不传=当前
 * @param unit 单位：day=天，week=周，month=月，year=年，不传默认按天
 */
export function fromNow(count?: number, unit: 'day' | 'week' | 'month' | 'year' = 'day') {
  const target = count !== undefined ? dayjs().add(count, unit) : dayjs()
  return target.fromNow()
}

/**
 * 获取日期所在年份的第几周
 * @param date 日期，不传默认当前时间
 */
export function getWeek(date?: string | number | Date) {
  return dayjs(date).week()
}
