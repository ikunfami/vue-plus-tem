/**
 * 指令统一导出
 * 每个模块自己通过 install(app) 注册指令
 */

export { install as installPermission } from './permission'
export { install as installTrack } from './track'
export { install as installWatermark } from './watermark'
