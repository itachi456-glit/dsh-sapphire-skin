/**
 * 中英文双语词典与宿主语言探测。
 */

const MESSAGES = {
  pluginTitle: ['蓝宝石光学工作台', 'Sapphire Optical Studio'],
  pluginSubtitle: ['Sapphire Optical Suite', 'Sapphire Optical Suite'],
  masterEnable: ['启用蓝宝石皮肤', 'Enable Sapphire Skin'],
  restoreOfficial: ['一键还原官方外观', 'Restore Official Look'],
  reEnableSkin: ['重新启用蓝宝石皮肤', 'Enable Sapphire Skin'],
  officialModeHint: ['当前已还原为 DSH 官方默认外观，随时可重新开启。', 'DSH official appearance is restored. Re-enable anytime.'],
  tabAppearance: ['外观', 'Theme'],
  tabCraft: ['光学', 'Optics'],
  tabAmbient: ['氛围', 'Ambient'],
  tabWidgets: ['工作台', 'Studio'],
  tabSystem: ['系统', 'System'],
  sectionColorMode: ['明暗外观', 'Appearance Mode'],
  modeDark: ['深海暗夜', 'Midnight Dark'],
  modeLight: ['晨晶浅色', 'Crystal Light'],
  modeSystem: ['跟随系统', 'System'],
  sectionTheme: ['蓝宝石主题', 'Sapphire Themes'],
  sectionAccent: ['强调色', 'Accent Tone'],
  sectionCorners: ['圆角几何', 'Corner Geometry'],
  sectionCraft: ['光学质感与棱镜顶光', 'Optical Craft & Caustic Edge'],
  sectionMotion: ['阻尼动效', 'Choreographed Motion'],
  sectionWallpaper: ['环境氛围与壁纸工作室', 'Ambient Backdrop & Wallpaper'],
  sectionWidgets: ['首页与伴侣挂件', 'Home Dashboard & Companions'],
  sectionSystem: ['预设与维护', 'Presets & Maintenance'],
  toggleSurface: ['蓝宝石切面材质（晶面高光 / 发丝边 / 毛玻璃）', 'Gem Facet Glass (Specularity / Rim / Blur)'],
  toggleCaustic: ['输入框蓝宝石棱镜顶光折射边', 'Composer Sapphire Caustic Top Edge'],
  togglePointerGlow: ['鼠标跟随边缘折射光刃', 'Mouse-Tracking Edge Refraction Glow'],
  toggleFont: ['精工字体栈优化', 'Refined Typography Stack'],
  toggleDashboard: ['空会话首页：蓝宝石数据概览与热力图', 'Home Overview Card & Activity Heatmap'],
  toggleCompanions: ['输入框上沿：原创蓝宝石像素伴侣', 'Composer Pixel Sapphire Companions'],
  toggleOrnaments: ['对话框衍生光脉与画布流线', 'Composer Flowing Filigree & Frame Arcs'],
  toggleDock: ['显示右上角快捷控制按钮', 'Show Top-Right Quick Button'],
  labelSurfaceIntensity: ['光影质感强度', 'Optical Intensity'],
  labelBlur: ['壁纸模糊度', 'Wallpaper Blur'],
  labelBrightness: ['壁纸亮度', 'Wallpaper Brightness'],
  labelScrim: ['对话区护眼遮罩', 'Conversation Scrim'],
  cornerSharp: ['锐利', 'Sharp'],
  cornerBalanced: ['均衡', 'Balanced'],
  cornerSoft: ['温润', 'Soft'],
  motionFull: ['流体阻尼', 'Fluid'],
  motionSubtle: ['轻柔', 'Subtle'],
  motionOff: ['关闭', 'Off'],
  wpNone: ['纯净无纹', 'Clean'],
  wpLiquid: ['流光蓝宝', 'Liquid Sapphire'],
  wpMatrix: ['微晶矩阵', 'Micro Matrix'],
  wpAurora: ['蓝宝极光', 'Sapphire Aurora'],
  wpStarfield: ['星海微尘', 'Starfield'],
  wpFrost: ['冰晶折射', 'Frost Caustic'],
  wpCustom: ['本地媒体', 'Local Media'],
  uploadMedia: ['导入图片 / 视频', 'Import Image / Video'],
  clearMedia: ['清除本地媒体', 'Clear Media'],
  mediaHint: ['支持 PNG / JPG / WebP / MP4 / WebM，仅保存在本机浏览器中。', 'Supports PNG / JPG / WebP / MP4 / WebM. Stored locally in IndexedDB.'],
  mediaLoaded: ['已载入本地壁纸', 'Local wallpaper active'],
  mediaEmpty: ['尚未选择本地文件', 'No local file imported'],
  mediaError: ['文件读取失败，请确认格式受浏览器支持', 'Failed to load media file'],
  exportConfig: ['导出配置', 'Export'],
  importConfig: ['导入配置', 'Import'],
  resetDefaults: ['恢复默认', 'Reset'],
  copiedHint: ['配置 JSON 已复制到剪贴板', 'Preset JSON copied to clipboard'],
  importedHint: ['配置已导入并生效', 'Preset imported and applied'],
  importError: ['配置格式无效，未能导入', 'Invalid preset JSON'],
  dockTooltip: ['蓝宝石光学工作台 (Alt+Shift+S)', 'Sapphire Optical Studio (Alt+Shift+S)'],
  dockClose: ['收起', 'Collapse'],
  statusConflict: ['检测到其他第三方皮肤标记，建议仅启用一套皮肤插件以避免配色叠加。', 'Another third-party skin marker was detected. Keeping only one skin active is recommended.'],
  statusDrift: ['检测到宿主令牌目录变动，已自动降级兼容运行。', 'Host token catalog changed; running in fail-soft compatibility mode.'],
  statusStorageLocal: ['偏好已保存在本机浏览器本地存储。', 'Preferences persisted in browser localStorage.'],
  shortcutHint: ['Alt+Shift+S', 'Alt+Shift+S'],
  dashTitle: ['蓝宝石工作台', 'Sapphire Workbench'],
  dashTabOverview: ['概览', 'Overview'],
  dashTabWorkspaces: ['工作区', 'Workspaces'],
  dashTabShortcuts: ['快捷键', 'Shortcuts'],
  dashSessions: ['会话总数', 'Sessions'],
  dashWorkspaces: ['工作区数', 'Workspaces'],
  dashActiveDays: ['活跃天数', 'Active Days'],
  dashRecent7d: ['近 7 天会话', 'Last 7 Days'],
  dashRecent30d: ['近 30 天会话', 'Last 30 Days'],
  dashCurrentTheme: ['当前光学方案', 'Active Optics'],
  dashHeatmapTitle: ['近 18 周活跃热力图', '18-Week Activity Heatmap'],
  dashHeatmapLow: ['少', 'Less'],
  dashHeatmapHigh: ['多', 'More'],
  dashSubLocal: ['本机实时统计', 'Local live stats'],
  dashSubReady: ['实时跟随宿主', 'Synced with host'],
  dashNoWorkspaces: ['暂无已识别的工作区，打开侧边栏即可同步。', 'No workspaces detected yet.'],
  dashShortcutStudio: ['呼出 / 收起蓝宝石控制中心', 'Toggle Sapphire Studio Drawer'],
  dashShortcutNew: ['新建会话（宿主快捷键）', 'New Session (Host Shortcut)'],
  dashShortcutRestore: ['一键还原官方外观（在工作台内点击）', 'One-Click Restore Official Look'],
  dashCollapse: ['折叠', 'Minimize'],
  dashExpand: ['展开概览', 'Show Overview'],
}

function normalizeLocale(raw) {
  if (!raw || typeof raw !== 'string') return 'zh'
  return raw.toLowerCase().startsWith('en') ? 'en' : 'zh'
}

function detectLocale(ctx, doc) {
  try {
    const loc = ctx && (typeof ctx.get === 'function' ? ctx.get('locale') : ctx.locale)
    if (loc) {
      if (typeof loc.getLocale === 'function') return normalizeLocale(loc.getLocale())
      if (typeof loc.current === 'string') return normalizeLocale(loc.current)
      if (typeof loc.locale === 'string') return normalizeLocale(loc.locale)
      if (typeof loc.language === 'string') return normalizeLocale(loc.language)
    }
  } catch (err) {
    /* ignore */
  }
  try {
    const htmlLang = doc && doc.documentElement && doc.documentElement.getAttribute && doc.documentElement.getAttribute('lang')
    if (htmlLang) return normalizeLocale(htmlLang)
  } catch (err) {
    /* ignore */
  }
  try {
    if (typeof navigator !== 'undefined' && navigator.language) return normalizeLocale(navigator.language)
  } catch (err) {
    /* ignore */
  }
  return 'zh'
}

function createTranslator(lang) {
  const idx = lang === 'en' ? 1 : 0
  return (key) => {
    const pair = Object.prototype.hasOwnProperty.call(MESSAGES, key) ? MESSAGES[key] : null
    return pair ? pair[idx] || pair[0] : key
  }
}
