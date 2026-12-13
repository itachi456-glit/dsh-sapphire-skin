/**
 * 全局常量与默认偏好配置（dsh-sapphire-skin v0.3）。
 * VERSION 由构建脚本从 package.json 自动注入。
 */

const PLUGIN_ID = 'dsh-sapphire-skin'
const LAYER_SOURCE = 'dsh-sapphire-skin'
const PROBE_LAYER_SOURCE = 'dsh-sapphire-skin:probe'

/** 根元素作用域属性：停用或一键还原官方时全部移除。 */
const ROOT_ATTR = 'data-dsh-sapphire-skin'
const SCHEME_ATTR = 'data-dsh-sapphire-scheme'
const CORNERS_ATTR = 'data-dsh-sapphire-corners'
const MOTION_ATTR = 'data-dsh-sapphire-motion'
const WALLPAPER_ACTIVE_ATTR = 'data-dsh-sapphire-wallpaper-active'
const CAUSTIC_ATTR = 'data-dsh-sapphire-caustic'
const POINTER_GLOW_ATTR = 'data-dsh-sapphire-pointer-glow'
const HOME_ACTIVE_ATTR = 'data-dsh-sapphire-home'
const HOME_SHIFT_ATTR = 'data-dsh-sapphire-shift'

/** DOM 标识。 */
const STYLE_ID = 'dsh-sapphire-skin-style'
const UI_STYLE_ID = 'dsh-sapphire-skin-ui-style'
const WALLPAPER_ATTR = 'data-dsh-sapphire-wallpaper'

/** 持久化与调试全局键。 */
const STORAGE_KEY = 'dsh-sapphire-skin:prefs'
const MEDIA_DB_NAME = 'dsh-sapphire-skin-media'
const MEDIA_STORE_NAME = 'wallpapers'
const MEDIA_KEY = 'custom'
const API_KEY = '__dshSapphireSkin'
const PROBE_KEY = '__dshSapphireSkinProbe'

/** 宿主客户端 ctx 服务依赖（写服务名而非包名）。 */
const SERVICE_INJECT = ['theme', 'slots']
const SERVICE_CANDIDATES = [
  'theme',
  'slots',
  'configForms',
  'locale',
  'sessions',
  'workspaces',
  'uiSession',
  'modules',
  'connection',
  'remote',
]
const TOKEN_NAME_LIMIT = 400

/**
 * 默认偏好（开箱即惊艳的深海蓝宝石光学工作台）：
 * - 默认深海蓝宝主题 + 均衡晶体圆角 + 精工光学质感 + 蓝宝石棱镜顶光 + 深海微晶暗幕背景；
 * - 首页蓝宝石数据概览卡 + 输入框上沿原创蓝宝石像素伴侣默认开启（均可一键关闭）；
 * - 右上角控制中心默认收起为与宿主顶栏齐平的 28x28 极简宝石图标，绝不遮挡主区或右下角。
 */
const DEFAULT_PREFS = {
  enabled: true,
  theme: 'sapphire-abyss',
  colorMode: 'dark',
  accent: 'auto',
  corners: 'balanced',
  surface: true,
  surfaceIntensity: 0.82,
  causticEdge: true,
  pointerGlow: true,
  motion: 'full',
  font: true,
  wallpaper: 'liquid-sapphire',
  whaleBreach: true,
  wallpaperBlur: 12,
  wallpaperBrightness: 0.86,
  wallpaperScrim: 0.58,
  dashboard: true,
  dashboardCollapsed: false,
  companions: true,
  ornaments: true,
  dockVisible: true,
  dockOpen: false,
}

const VALID_COLOR_MODES = ['dark', 'light', 'system']
const VALID_CORNERS = ['sharp', 'balanced', 'soft']
const VALID_MOTIONS = ['full', 'subtle', 'off']
const VALID_WALLPAPERS = ['none', 'liquid-sapphire', 'matrix-mist', 'aurora', 'starfield', 'frost-caustic', 'custom']
const isFn = (v) => typeof v === 'function'
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v)
const M_X = Math.max
const M_N = Math.min
const M_R = Math.round
const M_S = Math.sin
const M_A = Math.abs
const M_F = Math.floor
const M_D = Math.random
const isArr = Array.isArray
const oKeys = Object.keys
const sp = (el, k, v) => el && el.style && isFn(el.style.setProperty) && el.style.setProperty(k, v)
const rp = (el, k) => el && el.style && isFn(el.style.removeProperty) && el.style.removeProperty(k)
const qs = (p, s) => (p && isFn(p.querySelector) ? p.querySelector(s) : null)
const rAF = (f) => (typeof requestAnimationFrame === 'function' ? requestAnimationFrame(f) : 0)
const cAF = (id) => id && typeof cancelAnimationFrame === 'function' && cancelAnimationFrame(id)
const onEv = (t, n, f, rm, o) => t && isFn(t[rm ? 'removeEventListener' : 'addEventListener']) && t[rm ? 'removeEventListener' : 'addEventListener'](n, f, o)
