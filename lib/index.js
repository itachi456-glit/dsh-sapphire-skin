/**
 * dsh-sapphire-skin 宿主半（Node 侧）。
 *
 * 这一侧只负责让插件行成立：不起服务、不读写用户会话、不修改宿主文件。
 * 皮肤的全部渲染、材质、壁纸与设置逻辑都在浏览器半（lib/client.js）中完成，
 * 停用时由客户端 ctx.effect 统一回收。
 */

const name = 'dsh-sapphire-skin'

/** 宿主半不依赖任何 Node 侧服务。 */
const inject = []

/**
 * @param {import('@deepseek-ai/cordis').Context} ctx
 */
function apply(ctx) {
  void ctx
}

export { apply, inject, name }
