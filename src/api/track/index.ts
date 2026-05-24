/**
 * 埋点相关 API
 */

import { post } from '@/utils/http'
export * from './type'
import type { SubmitTrackParams } from './type'

/**
 * 批量提交埋点记录
 * @param data 埋点数据
 */
export function submitTrack(data: SubmitTrackParams): Promise<void> {
  return post<{ code: number; message: string }>({
    url: '/track/submit',
    data,
  }).then(() => undefined)
}
