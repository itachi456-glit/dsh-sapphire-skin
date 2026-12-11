/**
 * dsh-skin 宿主半（Node 侧）。
 *
 * 这一侧只负责让插件行成立：不起服务、不读写文件、不触碰会话数据。
 * 皮肤的全部逻辑都在浏览器半（lib/client.js）里完成。
 *
 * 之所以保留宿主半，是因为 DSH 的 bundle patch 需要一个可解析的包入口。
 */

const name = 'dsh-skin'

/** 注入依赖：宿主半不依赖任何服务。 */
const inject = []

/**
 * @param {import('@deepseek-ai/cordis').Context} ctx
 */
function apply(ctx) {
  // 无宿主侧副作用。主题注册、令牌覆盖、质感层与设置页都在客户端 bundle 里，
  // 由客户端的 ctx.effect 统一回收。
  void ctx
}

export { apply, inject, name }
