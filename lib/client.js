/* dsh-sapphire-skin v0.4.0 (MIT) */
;(()=>{
'use strict'
const VERSION='0.4.0'
const PLUGIN_ID='dsh-sapphire-skin'
const _LS='dsh-sapphire-skin'
const _PL='dsh-sapphire-skin:probe'
const ROOT_ATTR='data-dsh-sapphire-skin'
const _SC='data-dsh-sapphire-scheme'
const _CN='data-dsh-sapphire-corners'
const _MT='data-dsh-sapphire-motion'
const _WA='data-dsh-sapphire-wallpaper-active'
const _CA='data-dsh-sapphire-caustic'
const _PG='data-dsh-sapphire-pointer-glow'
const _HA='data-dsh-sapphire-home'
const _HS='data-dsh-sapphire-shift'
const _SI='dsh-sapphire-skin-style'
const _UI='dsh-sapphire-skin-ui-style'
const _WP='data-dsh-sapphire-wallpaper'
const _SK='dsh-sapphire-skin:prefs'
const _MD='dsh-sapphire-skin-media'
const _MS='wallpapers'
const _MK='custom'
const API_KEY='__dshSapphireSkin'
const PROBE_KEY='__dshSapphireSkinProbe'
const SERVICE_INJECT=['theme','slots']
const _SV=['theme','slots','configForms','locale','sessions','workspaces','uiSession','modules','connection','remote',]
const _TL=400
const _DP={enabled:true,theme:'sapphire-abyss',colorMode:'dark',accent:'auto',corners:'balanced',surface:true,surfaceIntensity:0.82,causticEdge:true,pointerGlow:true,motion:'full',font:true,wallpaper:'liquid-sapphire',wallpaperBlur:12,wallpaperBrightness:0.86,wallpaperScrim:0.58,dashboard:true,dashboardCollapsed:false,companions:true,ornaments:true,dockVisible:true,dockOpen:false,}
const VALID_COLOR_MODES=['dark','light','system']
const _VC=['sharp','balanced','soft']
const _VM=['full','subtle','off']
const _VW=['none','liquid-sapphire','matrix-mist','aurora','starfield','frost-caustic','custom']
const isFn=(v)=>typeof v==='function'
const clamp=(v,lo,hi)=>(v<lo?lo:v>hi?hi:v)
const MESSAGES={pluginTitle:['蓝宝石光学工作台','Sapphire Optical Studio'],pluginSubtitle:['Sapphire Optical Suite','Sapphire Optical Suite'],masterEnable:['启用蓝宝石皮肤','Enable Sapphire Skin'],restoreOfficial:['一键还原官方外观','Restore Official Look'],reEnableSkin:['重新启用蓝宝石皮肤','Enable Sapphire Skin'],officialModeHint:['当前已还原为 DSH 官方默认外观，随时可重新开启。','DSH official appearance is restored. Re-enable anytime.'],tabAppearance:['外观','Theme'],tabCraft:['光学','Optics'],tabAmbient:['氛围','Ambient'],tabWidgets:['工作台','Studio'],tabSystem:['系统','System'],sectionColorMode:['明暗外观','Appearance Mode'],modeDark:['深海暗夜','Midnight Dark'],modeLight:['晨晶浅色','Crystal Light'],modeSystem:['跟随系统','System'],sectionTheme:['蓝宝石主题','Sapphire Themes'],sectionAccent:['强调色','Accent Tone'],sectionCorners:['圆角几何','Corner Geometry'],sectionCraft:['光学质感与棱镜顶光','Optical Craft & Caustic Edge'],sectionMotion:['阻尼动效','Choreographed Motion'],sectionWallpaper:['环境氛围与壁纸工作室','Ambient Backdrop & Wallpaper'],sectionWidgets:['首页与伴侣挂件','Home Dashboard & Companions'],sectionSystem:['预设与维护','Presets & Maintenance'],toggleSurface:['蓝宝石切面材质（晶面高光 / 发丝边 / 毛玻璃）','Gem Facet Glass (Specularity / Rim / Blur)'],toggleCaustic:['输入框蓝宝石棱镜顶光折射边','Composer Sapphire Caustic Top Edge'],togglePointerGlow:['鼠标跟随边缘折射光刃','Mouse-Tracking Edge Refraction Glow'],toggleFont:['精工字体栈优化','Refined Typography Stack'],toggleDashboard:['空会话首页：蓝宝石数据概览与热力图','Home Overview Card & Activity Heatmap'],toggleCompanions:['输入框上沿：原创蓝宝石像素伴侣','Composer Pixel Sapphire Companions'],toggleOrnaments:['对话框衍生光脉与画布流线','Composer Flowing Filigree & Frame Arcs'],toggleDock:['显示右上角快捷控制按钮','Show Top-Right Quick Button'],labelSurfaceIntensity:['光影质感强度','Optical Intensity'],labelBlur:['壁纸模糊度','Wallpaper Blur'],labelBrightness:['壁纸亮度','Wallpaper Brightness'],labelScrim:['对话区护眼遮罩','Conversation Scrim'],cornerSharp:['锐利','Sharp'],cornerBalanced:['均衡','Balanced'],cornerSoft:['温润','Soft'],motionFull:['流体阻尼','Fluid'],motionSubtle:['轻柔','Subtle'],motionOff:['关闭','Off'],wpNone:['纯净无纹','Clean'],wpLiquid:['流光蓝宝','Liquid Sapphire'],wpMatrix:['微晶矩阵','Micro Matrix'],wpAurora:['蓝宝极光','Sapphire Aurora'],wpStarfield:['星海微尘','Starfield'],wpFrost:['冰晶折射','Frost Caustic'],wpCustom:['本地媒体','Local Media'],uploadMedia:['导入图片 / 视频','Import Image / Video'],clearMedia:['清除本地媒体','Clear Media'],mediaHint:['支持 PNG / JPG / WebP / MP4 / WebM，仅保存在本机浏览器中。','Supports PNG / JPG / WebP / MP4 / WebM. Stored locally in IndexedDB.'],mediaLoaded:['已载入本地壁纸','Local wallpaper active'],mediaEmpty:['尚未选择本地文件','No local file imported'],mediaError:['文件读取失败，请确认格式受浏览器支持','Failed to load media file'],exportConfig:['导出配置','Export'],importConfig:['导入配置','Import'],resetDefaults:['恢复默认','Reset'],copiedHint:['配置 JSON 已复制到剪贴板','Preset JSON copied to clipboard'],importedHint:['配置已导入并生效','Preset imported and applied'],importError:['配置格式无效，未能导入','Invalid preset JSON'],dockTooltip:['蓝宝石光学工作台 (Alt+Shift+S)','Sapphire Optical Studio (Alt+Shift+S)'],dockClose:['收起','Collapse'],statusConflict:['检测到其他第三方皮肤标记，建议仅启用一套皮肤插件以避免配色叠加。','Another third-party skin marker was detected. Keeping only one skin active is recommended.'],statusDrift:['检测到宿主令牌目录变动，已自动降级兼容运行。','Host token catalog changed; running in fail-soft compatibility mode.'],statusStorageLocal:['偏好已保存在本机浏览器本地存储。','Preferences persisted in browser localStorage.'],shortcutHint:['Alt+Shift+S','Alt+Shift+S'],dashTitle:['蓝宝石工作台','Sapphire Workbench'],dashTabOverview:['概览','Overview'],dashTabWorkspaces:['工作区','Workspaces'],dashTabShortcuts:['快捷键','Shortcuts'],dashSessions:['会话总数','Sessions'],dashWorkspaces:['工作区数','Workspaces'],dashActiveDays:['活跃天数','Active Days'],dashRecent7d:['近 7 天会话','Last 7 Days'],dashRecent30d:['近 30 天会话','Last 30 Days'],dashCurrentTheme:['当前光学方案','Active Optics'],dashHeatmapTitle:['近 18 周活跃热力图','18-Week Activity Heatmap'],dashHeatmapLow:['少','Less'],dashHeatmapHigh:['多','More'],dashSubLocal:['本机实时统计','Local live stats'],dashSubReady:['实时跟随宿主','Synced with host'],dashNoWorkspaces:['暂无已识别的工作区，打开侧边栏即可同步。','No workspaces detected yet.'],dashShortcutStudio:['呼出 / 收起蓝宝石控制中心','Toggle Sapphire Studio Drawer'],dashShortcutNew:['新建会话（宿主快捷键）','New Session (Host Shortcut)'],dashShortcutRestore:['一键还原官方外观（在工作台内点击）','One-Click Restore Official Look'],dashCollapse:['折叠','Minimize'],dashExpand:['展开概览','Show Overview'],}
function normalizeLocale(raw){if(!raw||typeof raw!=='string')return'zh'
return raw.toLowerCase().startsWith('en')?'en':'zh'}
function detectLocale(ctx,doc){try{const loc=ctx&&(isFn(ctx.get)?ctx.get('locale'):ctx.locale)
if(loc){if(isFn(loc.getLocale))return normalizeLocale(loc.getLocale())
if(typeof loc.current==='string')return normalizeLocale(loc.current)
if(typeof loc.locale==='string')return normalizeLocale(loc.locale)
if(typeof loc.language==='string')return normalizeLocale(loc.language)}
}catch{}
try{const htmlLang=doc&&doc.documentElement&&doc.documentElement.getAttribute&&doc.documentElement.getAttribute('lang')
if(htmlLang)return normalizeLocale(htmlLang)
}catch{}
try{if(typeof navigator!=='undefined'&&navigator.language)return normalizeLocale(navigator.language)
}catch{}
return'zh'}
function _cTR(lang){const idx=lang==='en'?1:0
return(key)=>{const pair=Object.prototype.hasOwnProperty.call(MESSAGES,key)?MESSAGES[key]:null
return pair?pair[idx]||pair[0]:key}}
const SEED_KEYS=['canvas','surface1','surface2','surface3','overlay','sidebar','bubble','input','text1','text2','text3','accentFill','accentHover','accentText','codeBg','tooltipBg','toastBg','toastLabel','onAccent',]
function mkSeed(mode,vals){const out={mode}
for(let i=0;i<SEED_KEYS.length;i++)out[SEED_KEYS[i]]=vals[i]
return out}
const THEMES=[{id:'sapphire-abyss',tone:'dark',label:{zh:'深海蓝宝',en:'Sapphire Abyss'},dark:mkSeed('dark',['#060C1A','#0A1328','#0F1C38','#16274C','#192C54','#040915','#0D1933','#0B162E','#EAF1FF','#A6BCE6','#809AC9','#2356D8','#2C63EB','#72A6FF','#081022','#050B18','#112042','#EAF1FF','#FFFFFF',]),light:mkSeed('light',['#F2F6FC','#FFFFFF','#EBF2FB','#DFE9F7','#FFFFFF','#E5EEF9','#E7F0FC','#FFFFFF','#0A162D','#33486E','#4E658C','#1D51D8','#1642B8','#1D51D8','#EEF4FC','#0A162D','#0A162D','#F2F6FC','#FFFFFF',]),},{id:'cobalt-slate',tone:'dark',label:{zh:'午夜钴蓝',en:'Cobalt Slate'},dark:mkSeed('dark',['#070B13','#0C121F','#121A2C','#19243B','#1C2842','#050810','#0F1727','#0D1422','#E6ECF7','#9FB2CF','#7E93B5','#214CC4','#2B5AD6','#6F9CF5','#090E18','#050810','#131D30','#E6ECF7','#FFFFFF',]),light:mkSeed('light',['#F4F6FA','#FFFFFF','#ECEFF6','#E1E6F0','#FFFFFF','#E7ECF4','#E9EEF7','#FFFFFF','#0C1422','#394761','#52627E','#214BC2','#193CA1','#214BC2','#F0F3F9','#0C1422','#0C1422','#F4F6FA','#FFFFFF',]),},{id:'crystal-porcelain',tone:'light',label:{zh:'晨晶蓝瓷',en:'Crystal Porcelain'},light:mkSeed('light',['#E3EEFC','#F7FBFF','#E7F1FD','#D7E6FC','#F9FCFF','#DCE9FA','#E0ECFD','#F8FBFF','#081733','#26416E','#3E5B8A','#1B52DE','#1341BC','#164AD1','#EBF3FE','#081733','#081733','#F4F8FF','#FFFFFF',]),dark:mkSeed('dark',['#071021','#0C1830','#122242','#192E57','#1D3461','#050B18','#0F1E3A','#0C1932','#ECF3FF','#AAC1E8','#829CC9','#2458DD','#2E66F0','#7BAEFF','#091428','#050B18','#122242','#ECF3FF','#FFFFFF',]),},{id:'glacier-mist',tone:'light',label:{zh:'冰川雾蓝',en:'Glacier Mist'},light:mkSeed('light',['#DCF0F5','#F3FBFC','#E1F2F7','#CEE8F0','#F6FCFD','#D3EAF1','#DBEFF5','#F5FCFD','#071D29','#20495E','#356075','#0B688A','#08526E','#0A6282','#E6F4F8','#071D29','#071D29','#F1F9FB','#FFFFFF',]),dark:mkSeed('dark',['#050D14','#091520','#0F202E','#162D40','#1A344A','#040A10','#0C1B27','#091622','#E6F1F7','#9EB8C9','#7C99AD','#176A99','#1E7CB0','#62BBE6','#061019','#040A10','#0F202E','#E6F1F7','#FFFFFF',]),},]
const mkA=(accentFill,accentHover,accentText)=>({accentFill,accentHover,accentText,onAccent:'#FFFFFF'})
const ACCENTS=[{id:'auto',label:{zh:'主题原色',en:'Theme Auto'},swatch:'#2356D8',light:null,dark:null},{id:'royal',label:{zh:'皇家蓝宝',en:'Royal Sapphire'},swatch:'#2563EB',light:mkA('#1E50D8','#163FB8','#1E50D8'),dark:mkA('#2458DF','#2E66F0','#75A9FF')},{id:'cyan',label:{zh:'冰川青晶',en:'Glacier Cyan'},swatch:'#0EA5E9',light:mkA('#0D6A8A','#095570','#0D6A8A'),dark:mkA('#0E7094','#1382AB','#5CCAEF')},{id:'indigo',label:{zh:'紫晶深靛',en:'Amethyst Indigo'},swatch:'#6366F1',light:mkA('#4740D6','#3832B5','#4740D6'),dark:mkA('#514ADF','#615AEB','#A39EFF')},{id:'titanium',label:{zh:'钛银极简',en:'Titanium Mono'},swatch:'#64748B',light:mkA('#33445E','#26344A','#33445E'),dark:mkA('#475B7A','#556B8F','#B7CBE8')},]
const CORNERS={sharp:{sm:'4px',md:'6px',lg:'9px',xl:'12px',pill:'7px'},balanced:{sm:'6px',md:'10px',lg:'14px',xl:'18px',pill:'999px'},soft:{sm:'8px',md:'14px',lg:'18px',xl:'24px',pill:'999px'},}
function findTheme(id){for(let i=0;i<THEMES.length;i++){if(THEMES[i].id===id)return THEMES[i]}
return null}
function findAccent(id){for(let i=0;i<ACCENTS.length;i++){if(ACCENTS[i].id===id)return ACCENTS[i]}
return ACCENTS[0]}
function resolveSeed(theme,scheme,accentId){const base=scheme==='dark'?theme.dark:theme.light
const accent=findAccent(accentId)
const override=accent&&(scheme==='dark'?accent.dark:accent.light)
if(!override)return Object.assign({},base)
return Object.assign({},base,override)}
function mix(color,percent,base){return'color-mix(in srgb, '+color+' '+percent+'%, '+base+')'}
function alpha(color,percent){return'color-mix(in srgb, '+color+' '+percent+'%, transparent)'}
function parseHex(hex){const clean=String(hex).replace('#','').trim()
if(clean.length!==6)return[0,0,0]
return[parseInt(clean.slice(0,2),16),parseInt(clean.slice(2,4),16),parseInt(clean.slice(4,6),16),]}
function compositeRgb(fg,bg,opacity){const a=Math.max(0,Math.min(1,opacity))
return[fg[0]*a+bg[0]*(1-a),fg[1]*a+bg[1]*(1-a),fg[2]*a+bg[2]*(1-a),]}
function relativeLuminance(rgb){const chan=rgb.map((v)=>{const s=v/255
return s<=0.03928?s/12.92:Math.pow((s+0.055)/1.055,2.4)})
return 0.2126*chan[0]+0.7152*chan[1]+0.0722*chan[2]}
function contrastRatio(hexA,hexB,overlayOpacity){const fg=parseHex(hexA)
const bg=parseHex(hexB)
const effectiveFg=overlayOpacity!==undefined?compositeRgb(fg,bg,overlayOpacity):fg
const l1=relativeLuminance(effectiveFg)
const l2=relativeLuminance(bg)
const lighter=Math.max(l1,l2)
const darker=Math.min(l1,l2)
return(lighter+0.05)/(darker+0.05)}
function surfaceOpacity(wallpaperActive,scrim,layer){if(!wallpaperActive)return 100
const s=Math.max(0.15,Math.min(0.95,typeof scrim==='number'?scrim:0.64))
const basePct=Math.round(18+s*62)
const map={base:Math.max(16,Math.min(72,basePct-24)),sidebar:Math.max(58,Math.min(92,basePct+12)),layer1:Math.min(95,Math.max(76,basePct+24)),layer2:Math.min(96,Math.max(80,basePct+28)),layer3:Math.min(97,Math.max(84,basePct+32)),overlay:Math.min(98,Math.max(90,basePct+36)),}
return map[layer]}
function _dTK(seed,opts){const dark=seed.mode==='dark'
const t1=seed.text1
const af=seed.accentFill
const ah=seed.accentHover
const at=seed.accentText
const wpActive=Boolean(opts&&opts.wallpaperActive)
const scrim=opts&&typeof opts.scrim==='number'?opts.scrim:0.76
const surf=(color,layer)=>{const pct=surfaceOpacity(wpActive,scrim,layer)
return pct>=100?color:alpha(color,pct)}
const s1=surf(seed.surface1,'layer1')
const s2=surf(seed.surface2,'layer2')
const s3=surf(seed.surface3,'layer3')
const sb=surf(seed.sidebar,'sidebar')
const t1a=(p)=>alpha(t1,p)
const afa=(p)=>alpha(af,p)
const mnu=alpha(seed.overlay,dark?84:88)
const t={}
const add=(pfx,obj)=>{for(const k of Object.keys(obj))t[pfx+k]=obj[k]}
add('--dsw-alias-',{'bg-base':surf(seed.canvas,'base'),'bg-layer-1':s1,'bg-layer-2':s2,'bg-layer-3':s3,'bg-overlay':surf(seed.overlay,'overlay'),'bg-module-platform':s2,'bg-multi-select':s2,'bg-document-preview':s2,'bg-skeleton':t1a(6),'bg-document-selection':afa(32),'bg-mask-1':alpha('#000000',dark?52:24),'bg-mask-2':alpha('#000000',dark?24:12),'bg-mask-3':alpha('#000000',48),'bg-mask-photo':alpha('#000000',88),'bg-mask-drop':dark?alpha(seed.canvas,72):alpha('#ffffff',72),'border-l1':t1a(dark?7:6),'border-l2':t1a(dark?11:10),'border-l2-darkmode-thin':t1a(7),'border-l3':t1a(dark?16:14),'border-l4':t1a(dark?22:18),'border-inverted':t1a(7),'border-inverted2':t1a(9),'brand-primary':af,'brand-primary-invert':seed.canvas,'brand-text':t1,'brand-primary-new-colorprimary-new-color':af,'button-primary-fill':af,'button-primary-hover':ah,'button-primary-dimmed':mix(af,18,seed.surface1),'button-info-fill':af,'button-info-hover':ah,'button-contrast-fill':mix(t1,86,seed.canvas),'button-elevated-fill':s1,'button-floating-fill':s2,'button-floating-hover':s3,'button-ghost-active-border':seed.text3,'button-ghost-active-fill':s2,'button-ghost-active-hover':s3,'button-tool-bar-fill':t1a(30),'button-tool-bar-fill-invisible':t1a(18),'button-tool-bar-hover':t1a(44),'interactive-bg-hover':t1a(6),'interactive-bg-active':t1a(10),'interactive-bg-hover-accent':afa(16),'interactive-bg-hover-solid':s3,'interactive-bg-hover-danger':alpha('#ec1313',dark?16:6),'label-primary':t1,'label-secondary':seed.text2,'label-tertiary':seed.text3,'label-caption':mix(seed.text3,86,seed.canvas),'label-dimmed':mix(seed.text2,42,seed.canvas),'label-primary-bluish':mix(at,68,t1),'label-primary-dimmed':t1,'label-primary-foreground':seed.onAccent,'label-primary-inverted':seed.canvas,'label-document-preview':seed.text2,'label-shimmer':alpha(dark?'#ffffff':'#000000',dark?42:28),'label-deep-diving':at,'label-deep-diving-shimmer':mix(at,55,t1),'menu-icon':seed.text2,link:at,'markdown-code-block':seed.codeBg,'markdown-code-block-banner':s2,'markdown-inline-code':mix(af,12,seed.surface1),'markdown-citation':s2,'markdown-placeholder':s2,'markdown-tag':s3,'markdown-code-segment-selected':s3,'markdown-code-segment-unselected':seed.codeBg,'state-business-primary':at,'state-business-tertiary':mix(af,18,seed.canvas),'scrollbar-bg-l1':t1a(16),'scrollbar-bg-l2':t1a(22),'scrollbar-hover-l1':t1a(30),'scrollbar-hover-l2':t1a(38),'switch-thumb':dark?mix(t1,60,seed.canvas):'#ffffff','toast-bg':seed.toastBg,'toast-label':seed.toastLabel,'tooltip-bg':seed.tooltipBg,'tooltip-key-bg':mix(seed.tooltipBg,82,'#ffffff'),'turn-trigger-bg':seed.codeBg,'turn-trigger-bg-hover':t1a(8),'settings-card-fill':s1,'settings-card-stroke':t1a(9),'onboarding-accent':at,'onboarding-card-fill':s1,'onboarding-checkbox-border':t1a(14),'onboarding-secondary-fill':s2,'menu-group-header-fill':alpha(seed.surface3,92),})
add('--dsw-specific-',{bubble:surf(seed.bubble,'layer2'),'bubble-highlight':mix(af,16,seed.bubble),'input-major':surf(seed.input,'layer1'),'login-input':s2,selector:s2,tip:s2,'sidebar-fill':sb,'sidebar-nav-item-active':mix(af,14,seed.sidebar),'sidebar-nav-item-active-accent':mix(af,24,seed.sidebar),'sidebar-nav-item-hover':t1a(6),'sidebar-glass-fill':sb,'sidebar-glass-collapsed-fill':sb,'sidebar-tint':afa(10),'sidebar-wash-top':afa(11),'sidebar-wash-top-clear':afa(0),'sidebar-wash-bottom':afa(9),'sidebar-wash-bottom-clear':afa(0),menu:mnu,})
t['--dsw-menu-surface-fill']=mnu
t['--dsw-elevation-prominent']=dark
?'0 22px 54px rgba(2, 8, 24, 0.52), 0 2px 10px rgba(2, 8, 24, 0.36)'
:'0 18px 44px rgba(15, 42, 105, 0.14), 0 2px 8px rgba(15, 42, 105, 0.08)'
return t}
function _bOV(theme,opts){const accentId=opts&&opts.accent?opts.accent:'auto'
const lightSeed=resolveSeed(theme,'light',accentId)
const darkSeed=resolveSeed(theme,'dark',accentId)
const light=_dTK(lightSeed,opts)
const dark=_dTK(darkSeed,opts)
const overrides={}
const names=Object.keys(light)
for(let i=0;i<names.length;i++){const name=names[i]
overrides[name]={light:light[name],dark:dark[name]}}
return overrides}
const EASE='cubic-bezier(.22,1,.36,1)'
const af=(s,p)=>alpha(s.accentFill,p)
const at=(s,p)=>alpha(s.accentText,p)
const bf=(v)=>'-webkit-backdrop-~t'+v+';backdrop-~t'+v+';'
const B='~q~gr);'
const C='~2~gc);'+B
const TR='~2~5;'
const EL='white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'
const FX='~iflex;align-items:center;'
const PN='~f;'
const CSS_TOK={0:'background-image:',1:'background-size:',2:'background:',3:'border-radius:',4:'border-color:',5:'transparent',6:'transform:',7:'box-shadow:',8:'transition:',9:'radial-gradient(',a:'linear-gradient(',b:'position:absolute;inset:0;',c:'position:',d:'opacity:',e:'font-size:',f:'pointer-events:none',g:'var(--u-',h:'var(--dss-',i:'display:',j:'padding:',k:'color:',l:'height:',m:'width:',n:'justify-content:',o:'translate3d(',p:'font-weight:',q:'border:1px solid ',r:'border:',s:'animation:',t:'filter:',u:'margin-bottom:',v:'rgba(',w:'mask-image:',x:'cursor:pointer;',y:'drop-shadow(0 0 ',z:'inset 0 1px 0 ',}
const finCss=(arr,sep)=>arr.join(sep===undefined?'\n':sep).replace(/~([0-9a-z])/g,(_,k)=>CSS_TOK[k])
function motionTiming(motion,reducedMotion){if(reducedMotion||motion==='off'){return{micro:'0ms',panel:'0ms',overlay:'0ms',animated:false}}
if(motion==='subtle'){return{micro:'120ms',panel:'180ms',overlay:'200ms',animated:false}}
return{micro:'180ms',panel:'260ms',overlay:'300ms',animated:true}}
function _pWB(preset,seed,dark){const rg=(pos,col,end)=>'~9'+pos+','+col+' 0%,~5 '+end+')'
const lin=(deg,mid)=>'~a'+deg+'deg,'+seed.canvas+' 0%,'+seed.surface2+(mid?' '+mid+','+seed.surface3:'')+' 100%)'
const s3=(p)=>alpha(seed.surface3,p)
const cfgs={'liquid-sapphire':[[rg('92% 72% at 16% 12%',af(seed,dark?34:22),'62%'),rg('76% 64% at 86% 24%',at(seed,dark?24:20),'60%'),rg('84% 72% at 54% 96%',s3(dark?52:54),'68%'),lin(156,'52%')]],'matrix-mist':[[rg('88% 72% at 50% 0%',af(seed,dark?26:18),'66%'),rg('66% 58% at 86% 90%',at(seed,dark?20:16),'68%'),rg('58% 54% at 14% 84%',s3(dark?40:48),'72%'),lin(168,'54%')]],starfield:[[rg('76% 64% at 22% 16%',af(seed,dark?30:20),'64%'),rg('62% 55% at 78% 82%',at(seed,dark?24:18),'65%'),lin(165)]],'frost-caustic':[[rg('80% 64% at 18% 10%',at(seed,dark?32:26),'62%'),rg('68% 58% at 84% 22%',af(seed,dark?28:22),'60%'),rg('84% 68% at 48% 96%',s3(dark?50:54),'68%'),lin(142,'50%')]],}
const hit=cfgs[preset]
return(hit?hit[0]:[rg('96% 74% at 14% 6%',af(seed,dark?40:28),'60%'),rg('80% 70% at 88% 14%',at(seed,dark?28:22),'58%'),rg('90% 80% at 50% 104%',s3(dark?54:52),'64%'),lin(160,'52%')]).join(',')}
function _gSB(baseColor,seed,dark,opacityPct){const facetHi=dark?'~v255,255,255,.065)':'~v255,255,255,.72)'
const facetLo=alpha(seed.accentText,dark?8:12)
const sheen=dark?alpha(seed.accentText,12):'~v255,255,255,.58)'
return['~9280px circle at ~hmx,-400px) ~hmy,-400px), '+sheen+' 0%,~5 70%)','~a135deg, '+facetHi+' 0%,~5 48%, '+facetLo+' 100%)',alpha(baseColor,opacityPct),].join(', ')}
function _pPB(push,selector,seed,dark){const core=dark?'#E0F2FE':'#FFFFFF'
const mid=dark?'#38BDF8':seed.accentFill
const edge=alpha(seed.accentText,dark?75:58)
push(selector+'::after{content:"";~cabsolute;inset:-1px;~3inherit;~j1.5px;~f;z-index:2;~2~9240px circle at ~hmx,-400px) ~hmy,-400px), '+core+' 0%, '+mid+' 26%, '+edge+' 50%,~5 74%);-webkit-mask:~a#fff 0 0) content-box,~a#fff 0 0);-webkit-mask-composite:xor;mask:~a#fff 0 0) content-box,~a#fff 0 0);mask-composite:exclude;~d~hma,0);~8opacity 220ms ease;')
push('}')}
function _bSC(model){const prefs=model.prefs
if(!prefs.enabled)return''
const dark=model.scheme==='dark'
const seed=resolveSeed(model.theme,model.scheme,prefs.accent)
const corners=CORNERS[prefs.corners]||CORNERS.balanced
const timing=motionTiming(prefs.motion,model.reducedMotion)
const intensity=Math.max(0,Math.min(1,typeof prefs.surfaceIntensity==='number'?prefs.surfaceIntensity:0.82))
const wpActive=prefs.wallpaper!=='none'
const rimAlpha=Math.round((dark?11:18)+intensity*(dark?9:12))
const specAlpha=dark?(0.07+intensity*0.12).toFixed(3):(0.76+intensity*0.22).toFixed(3)
const glowAlpha=Math.round((dark?20:16)+intensity*(dark?20:14))
const blurPx=Math.round(16+intensity*12)
const root='html['+ROOT_ATTR+']'
const S=root+' '
const wpRoot='html['+_WA+']'
const causticRoot='html['+_CA+']'
const ptrRoot='html['+_PG+'="on"]'
const out=[]
const push=(...s)=>out.push(...s)
const W='['+_WP+']'
push(root+'{--dr-s: '+corners.sm+';--dr-m: '+corners.md+';--dr-l: '+corners.lg+';--dss-r-xl: '+corners.xl+';--dr-p: '+corners.pill+';--de: '+EASE+';--dss-dur-micro: '+timing.micro+';--dd-p: '+timing.panel+';--dd-o: '+timing.overlay+';--dss-rim: '+alpha(dark?seed.accentText:seed.accentFill,rimAlpha)+';--dss-rim-s: '+alpha(dark?seed.accentText:seed.accentFill,rimAlpha+12)+';--dss-spec:~v255,255,255, '+specAlpha+');--dss-spec-lo: '+alpha(seed.accentFill,dark?14:10)+';--dss-glow: '+alpha(seed.accentFill,glowAlpha)+';--dss-ring: '+alpha(seed.accentText,dark?56:48)+';--dss-blur: '+blurPx+'px;--dss-sat: '+(dark?'160%':'182%')+';--dss-sh: '+(dark?'0 14px 36px ~v1,5,18,.54),0 1px 3px ~v1,5,18,.4)':'0 10px 28px ~v14,52,130,.11),0 2px 6px ~v14,52,130,.06)')+';--dss-sh-f: '+(dark?'0 24px 56px ~v1,5,18,.66),0 3px 12px ~v1,5,18,.46)':'0 20px 46px ~v14,52,130,.16),0 3px 10px ~v14,52,130,.08)')+';--dss-wp-blur: '+Math.round(prefs.wallpaperBlur)+'px;--dss-wp-bright: '+Number(prefs.wallpaperBrightness).toFixed(2)+';}',S+'::selection{~2 '+alpha(seed.accentFill,34)+';~kinherit}',S+'::-webkit-scrollbar{~m8px;~l8px}',S+'::-webkit-scrollbar-track{~2~5}',S+'::-webkit-scrollbar-thumb{~2 '+alpha(seed.text1,18)+';~r2px solid ~5;~3999px;background-clip:content-box}',S+'::-webkit-scrollbar-thumb:hover{~2 '+alpha(seed.text1,36)+';background-clip:content-box}')
if(prefs.surface){push(S+'[data-composer-card]{')
push('~crelative;~3~hr-xl);~q~hrim);~2 '+_gSB(seed.input,seed,dark,dark?76:68)+';~7~hsh),~z~hspec),inset 0 -1px 0 ~hspec-lo);'+bf('blur(~hblur)) saturate(~hsat))'),'~8border-color ~hdur-micro) var(--de),box-shadow var(--dd-p) var(--de);}',S+'[data-composer-card]:focus-within{~4~hring);~7~hsh-f),~z~hspec),inset 0 -1px 0 ~hspec-lo),0 0 0 1px '+alpha(seed.accentText,dark?28:22)+';}')
if(prefs.causticEdge){push(causticRoot+' [data-composer-card]::before{')
push('content:"";~cabsolute;left:10%;right:10%;top:-1px;~l1.5px;~f;~3999px;z-index:1;~2~a90deg,~5 0%, '+alpha(seed.accentFill,82)+' 22%,#38BDF8 50%, '+alpha('#818CF8',90)+' 78%,~5 100%);~d '+(dark?'0.92':'0.82')+';~8opacity var(--dd-p) var(--de),left var(--dd-p) var(--de),right var(--dd-p) var(--de);}')
push(causticRoot+' [data-composer-card]:focus-within::before{left:3%;right:3%;~d1}')}
if(prefs.pointerGlow){_pPB(push,ptrRoot+' [data-composer-card]',seed,dark)}
const sendSel=['发送','Send','send','Submit'].map((k)=>S+'[data-composer-card] button[aria-label*="'+k+'"]').join(', ')
const sendActive=['发送','Send','send','Submit'].map((k)=>S+'[data-composer-card] button[aria-label*="'+k+'"]:not(:disabled)').join(', ')
push(sendSel+'{~3var(--dr-p);~8transform ~hdur-micro) var(--de),box-shadow ~hdur-micro) var(--de),filter ~hdur-micro) ease}',sendActive+'{~2~a180deg, '+seed.accentHover+' 0%, '+seed.accentFill+' 100%);~k '+seed.onAccent+';~70 4px 14px ~hglow),~z~v255,255,255,.36)}',sendActive+':hover{~6translateY(-1px) scale(1.04);~tbrightness(1.08)}',sendActive+':active{~6translateY(0) scale(.95)}',S+'[data-sidebar-scrollport] nav button, '+S+'[data-sidebar-scrollport] [role="treeitem"]{~3var(--dr-m);~crelative;~8background-color ~hdur-micro) var(--de),color ~hdur-micro) var(--de)}',S+'[data-sidebar-scrollport] nav button:hover, '+S+'[data-sidebar-scrollport] [role="treeitem"]:hover{background-~kvar(--dsw-alias-interactive-bg-hover)}',S+'[data-sidebar-scrollport] [aria-selected="true"], '+S+'[data-sidebar-scrollport] [aria-current="page"], '+S+'[data-sidebar-scrollport] [data-active="true"]{~7inset 2.5px 0 0 '+seed.accentText+'}',S+'[data-slot="sidebar.session.action"] button{~3var(--dr-m);~q~hrim);~2 '+alpha(seed.surface1,dark?72:66)+';~7~z~hspec);~8background-color ~hdur-micro) var(--de),border-color ~hdur-micro) var(--de)}',S+'[data-slot="sidebar.session.action"] button:hover{~4~hring)}',S+'[data-dsh-panel-host], '+S+'[data-sidebar-right-panel], '+S+'[data-dsh-bottom-panel]{~4~hrim)}',S+'pre{~3var(--dr-l);~q~hrim);~7~z~hspec)}',S+':not(pre) > code{~3var(--dr-s);~q'+alpha(seed.accentText,dark?24:20)+';~j.1em .36em}',S+'kbd{~3var(--dr-s);~q~hrim-s);~2~a180deg, '+seed.surface1+' 0%, '+seed.surface2+' 100%);~70 1.5px 0 ~hrim-s),~z~hspec);~j.12em .44em;~e.84em}',S+'blockquote{border-left:2.5px solid '+seed.accentText+';~2 '+alpha(seed.accentFill,dark?9:7)+';~30 var(--dr-m) var(--dr-m) 0}')
push(S+'[role="menu"], '+S+'[role="listbox"], '+S+'[role="dialog"]{~3var(--dr-l);~q~hrim);~7~hsh-f),~z~hspec);'+bf('blur(~hblur)) saturate(~hsat))')+'}')}
if(wpActive){push(wpRoot+' body, '+wpRoot+' #root, '+wpRoot+' [data-rightbar-collapsed], '+wpRoot+' [data-dsh-center-col]{~2~5}')
push(W+'{~cfixed;inset:0;z-index:-1;~f;overflow:hidden;~2 '+_pWB(prefs.wallpaper,seed,dark)+'}',W+' .dss-wp-canvas{~b~m100%;~l100%;~iblock}',W+' .dss-wp-media{~b~m100%;~l100%;object-fit:cover;~tblur(~hwp-blur)) brightness(~hwp-bright));~6scale(1.06)}',W+' .dss-wp-scrim{~b~2 '+(prefs.wallpaper==='custom'?alpha(seed.canvas,Math.round(prefs.wallpaperScrim*68)):'~985% 75% at 50% 45%,~5 0%, '+alpha(seed.canvas,dark?42:24)+' 100%)')+'}',W+' .dss-wp-flow{~cabsolute;inset:-18%;~f;~tblur(56px)}',W+' .dss-flow-orb{~cabsolute;~3999px;will-change:transform}',W+' .dss-flow-a{left:4%;top:4%;~m58%;~l54%;~2~9closest-side, '+af(seed,dark?38:26)+' 0%, '+at(seed,dark?14:10)+' 56%,~5 100%)}',W+' .dss-flow-b{right:2%;top:18%;~m52%;~l56%;~2~9closest-side, '+at(seed,dark?30:24)+' 0%, '+alpha('#38BDF8',dark?14:10)+' 54%,~5 100%)}',W+' .dss-flow-c{left:24%;bottom:2%;~m56%;~l48%;~2~9closest-side, '+alpha('#6366F1',dark?28:18)+' 0%, '+af(seed,dark?14:10)+' 58%,~5 100%)}')
if(timing.animated){push('@keyframes dss-flow-1{0%{~6~o-4%,-3%,0) rotate(0deg) scale(1)}50%{~6~o14%,9%,0) rotate(16deg) scale(1.12)}100%{~6~o3%,14%,0) rotate(-10deg) scale(.96)}}')
push('@keyframes dss-flow-2{0%{~6~o5%,-5%,0) rotate(0deg) scale(1.04)}50%{~6~o-14%,10%,0) rotate(-18deg) scale(.94)}100%{~6~o-4%,-10%,0) rotate(12deg) scale(1.1)}}@keyframes dss-flow-3{0%{~6~o-6%,4%,0) scale(1)}50%{~6~o12%,-11%,0) scale(1.14)}100%{~6~o-10%,-4%,0) scale(.95)}}',W+' .dss-flow-a{~sdss-flow-1 19s ease-in-out infinite alternate}',W+' .dss-flow-b{~sdss-flow-2 25s ease-in-out infinite alternate}')
push(W+' .dss-flow-c{~sdss-flow-3 31s ease-in-out infinite alternate}')}
const gSub=alpha(dark?seed.accentText:seed.accentFill,dark?5:6)
const gMaj=alpha(dark?'#38BDF8':seed.accentFill,dark?11:12)
push(W+' .dss-wp-grid{~b~f;~0~a'+gSub+' 1px,~5 1px),~a90deg, '+gSub+' 1px,~5 1px),~a'+gMaj+' 1px,~5 1px),~a90deg, '+gMaj+' 1px,~5 1px);~132px 32px,32px 32px,128px 128px,128px 128px;-webkit-~w~988% 82% at 52% 48%,~v0,0,0,.45) 0%,#000 58%,~v0,0,0,.22) 100%);~w~988% 82% at 52% 48%,~v0,0,0,.45) 0%,#000 58%,~v0,0,0,.22) 100%);}')
if(prefs.pointerGlow&&!model.reducedMotion){const pSub=alpha(dark?'#38BDF8':seed.accentFill,dark?24:20)
const pMaj=alpha(dark?'#E0F2FE':seed.accentFill,dark?36:30)
const pHalo=alpha(dark?'#38BDF8':seed.accentFill,dark?14:9)
const pMask='~9250px circle at ~hgx,-400px) ~hgy,-400px),#000 0%,~v0,0,0,.5) 44%,~5 100%)'
push(W+' .dss-wp-probe{~b~f;~d~hga,0);~8opacity 280ms ease;~0~9220px circle at ~hgx,-400px) ~hgy,-400px), '+pHalo+' 0%,~5 72%),~a'+pSub+' 1px,~5 1px),~a90deg, '+pSub+' 1px,~5 1px),~a'+pMaj+' 1px,~5 1px),~a90deg, '+pMaj+' 1px,~5 1px);~1100% 100%,32px 32px,32px 32px,128px 128px,128px 128px;-webkit-~w '+pMask+';~w '+pMask+';')
push('}')}
if(timing.animated){push('@keyframes dss-optic-sweep{0%{~6~o-120%,-18%,0) skewX(-24deg);~d0}12%{~d1}52%{~d.7}68%,100%{~6~o220%,18%,0) skewX(-24deg);~d0}}')
push(W+' .dss-wp-sweep{~cabsolute;inset:-10% 0;~m34%;~f;will-change:transform;~2~a90deg,~5 0%, '+alpha(dark?'#38BDF8':seed.accentFill,dark?5:4)+' 42%, '+alpha(dark?'#E0F2FE':seed.accentText,dark?9:7)+' 50%, '+alpha(dark?'#818CF8':seed.accentFill,dark?5:4)+' 58%,~5 100%);~sdss-optic-sweep 15s ease-in-out infinite;')
push('}')}}
return finCss(out)}
function _bUC(model){const dark=model.scheme==='dark'
const seed=resolveSeed(model.theme,model.scheme,model.prefs.accent)
const timing=motionTiming(model.prefs.motion,model.reducedMotion)
const ptrRoot='html['+_PG+'="on"]'
const panelBg=_gSB(seed.surface1,seed,dark,dark?80:66)
const cardBg=alpha(seed.surface2,dark?68:62)
const rim=alpha(dark?seed.accentText:seed.accentFill,dark?22:24)
const hi=dark?'~v255,255,255,.14)':'~v255,255,255,.92)'
const hiLo=alpha(seed.accentFill,dark?16:12)
const hover=alpha(seed.accentFill,dark?14:9)
const shadow=dark
?'0 24px 56px ~v1,5,18,.66),0 2px 10px ~v1,5,18,.45)'
:'0 18px 44px ~v14,52,130,.14),0 2px 8px ~v14,52,130,.08)'
const out=[]
const push=(...s)=>out.push(...s)
push('.dss-ui{--u-bg: '+alpha(seed.surface1,dark?82:70)+';--u-c: '+cardBg+';--u-r: '+rim+';--u-hi: '+hi+';--u-hl: '+hiLo+';--u-h: '+hover+';--u-t: '+seed.text1+';--u-t2: '+seed.text2+';--u-t3: '+seed.text3+';--u-a: '+seed.accentFill+';--u-at: '+seed.accentText+';--u-oa: '+seed.onAccent+';--u-sh: '+shadow+';~k~gt);font-family:"Segoe UI Variable Text","Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;~e13px;line-~l1.5;box-sizing:border-box;}.dss-ui *{box-sizing:border-box}.dss-launcher{~cfixed;top:51px;right:calc(~hright-offset,14px) + 74px);z-index:1200;~m28px;~l28px;~38px;~q~gr);~2 '+panelBg+';~k~gat);~70 4px 12px ~v2,12,36,.18),~z~ghi);'+bf('blur(18px) saturate(180%)'),'~igrid;place-items:center;~xpointer-events:auto;~j0;~8transform '+timing.micro+' '+EASE+',border-color '+timing.micro+' ease;}.dss-launcher:hover{~6scale(1.07);~4~gat)}.dss-launcher:active{~6scale(.94)}.dss-launcher[data-enabled="false"]{~d.65;~tgrayscale(.6)}.dss-drawer{~cfixed;top:86px;right:~hright-offset,14px);z-index:1200;~m332px;max-~lcalc(100vh - 110px);overflow-y:auto;pointer-events:auto;~j14px;~316px;~q~gr);~2 '+panelBg+';~7~gsh),~z~ghi),inset 0 -1px 0 ~ghl);'+bf('blur(28px) saturate(185%)'),'~sdss-drawer-in '+timing.overlay+' '+EASE+' both;}@keyframes dss-drawer-in{from{~d0;~6translateY(-8px) scale(.98)}to{~d1;~6none}}')
if(model.prefs.pointerGlow){_pPB(push,ptrRoot+' .dss-drawer',seed,dark)
_pPB(push,ptrRoot+' .dss-dash',seed,dark)}
push('.dss-head{'+FX+'~nspace-between;gap:8px;~u10px}.dss-brand{'+FX+'gap:8px}.dss-brand-title{~p600;~e13.5px}.dss-brand-sub{~e11px;~k~gt3)}.dss-icon-btn{'+B+'~2~gh);~k~gt2);~m26px;~l26px;~38px;~igrid;place-items:center;~x~j0;~e14px}.dss-icon-btn:hover{~k~gt);~4~gat)}.dss-tabs{~igrid;grid-template-columns:repeat(5,1fr);gap:4px;~j3px;~310px;'+C+'~u10px}.dss-tab{~x~rnone;~37px;~j5px 2px;~e11.5px;'+TR+'~k~gt2);text-align:center}.dss-tab:hover{~k~gt)}.dss-tab[data-active="true"]{~2~ga);~k~goa);~p600}html['+_HA+'="1"] ['+_HS+'="1"]{~6translateY(~hhome-shift,0px));~8transform '+timing.panel+' '+EASE+'}.dss-dash-wrap{~cfixed;z-index:900;pointer-events:auto;~6translateX(-50%);~8opacity '+timing.panel+' ease}.dss-dash{~crelative;~m520px;max-~mcalc(100vw - 340px);overflow-y:auto;~j10px 13px;~315px;~2 '+panelBg+';'+B,'~7~gsh),~z~ghi),inset 0 -1px 0 ~ghl);'+bf('blur(26px) saturate(185%)'),'}.dss-dash-top{'+FX+'~nspace-between;gap:6px;~u8px}.dss-dash-right{'+FX+'gap:8px}.dss-tech-badge{~iinline-flex;align-items:center;gap:5px;font:600 9.5px/1 "Cascadia Mono",Consolas,monospace;letter-spacing:.08em;~k~gt3);~j4px 7px;~3999px;'+C+'}.dss-live-dot{~m6px;~l6px;~3999px;~2~gat);~70 0 8px ~gat)}.dss-dash-pills{~iflex;gap:3px;~j2px;~38px;~2~gh);'+B+'}.dss-dash-pill{~x~rnone;'+TR+'~k~gt2);~j3px 9px;~36px;~e11.5px}.dss-dash-pill[data-active="true"]{~2 '+alpha(seed.surface1,dark?92:95)+';~k~gt);~p600;~7~z~ghi)}.dss-dash-grid{~igrid;grid-template-columns:repeat(3,1fr);gap:6px;~u9px}.dss-stat{~j7px 10px;~310px;'+C+'~7~z~ghi)}.dss-stat-label{~e10.5px;~k~gt3);~u2px}.dss-stat-val{~e16px;~p700;line-~l1.2;letter-spacing:-0.02em;font-variant-numeric:tabular-nums;~k~gt)}.dss-stat-val-sm{~e12.5px;~p600;line-~l1.3;~k~gat);margin-top:2px;'+EL+'}.dss-stat-sub{~e10px;~k~gt3);margin-top:1px}.dss-heat-head{'+FX+'~nspace-between;~e10.5px;~k~gt3);~u5px}.dss-heat-legend{'+FX+'gap:3px}.dss-heat-grid{~igrid;grid-template-rows:repeat(7,11px);grid-auto-columns:11px;grid-auto-flow:column;gap:3px;~ncenter}.dss-heat-cell{~m11px;~l11px;~32.5px;~2 '+alpha(seed.accentFill,dark?11:10)+';~q'+alpha(seed.accentText,8)+'}.dss-heat-cell[data-lv="1"]{~2 '+alpha(seed.accentFill,38)+'}.dss-heat-cell[data-lv="2"]{~2 '+alpha(seed.accentFill,62)+'}.dss-heat-cell[data-lv="3"]{~2 '+alpha(seed.accentText,84)+'}.dss-heat-cell[data-lv="4"]{~2 '+seed.accentText+';~70 0 7px '+alpha(seed.accentText,70)+'}.dss-heat-swatch{~m9px;~l9px;~32px;~iinline-block}.dss-ws-list{~igrid;grid-template-columns:repeat(2,1fr);gap:6px}.dss-ws-item{~j7px 10px;~39px;'+C+'~e12px;~k~gt2);'+EL+'}.dss-key-list{~igrid;gap:6px}.dss-key-row{'+FX+'~nspace-between;~j6px 10px;~39px;'+C+'~e12px;~k~gt2)}.dss-dash-mini-wrap{~cfixed;z-index:900;pointer-events:auto}.dss-dash-mini{~l28px;~j0 11px;~3999px;'+B+'~2 '+panelBg+';~k~gt2);~e12px;~x~iinline-flex;align-items:center;gap:6px;~7~gsh);'+bf('blur(16px)')+'}.dss-dash-mini:hover{~k~gt);~4~gat)}.dss-ornament-layer{~cfixed;inset:0;z-index:880;'+PN+'--o-hi: '+(dark?'#EFF9FF':'#1D4ED8')+';--o-c1: '+(dark?'#38BDF8':'#0284C7')+';--o-c2:~gat);--o-c3: '+(dark?'#A5B4FC':'#6366F1')+'}.dss-wing{~cfixed;'+PN+'~k~gat);~d '+(dark?'0.86':'0.74')+';~t~y5px '+alpha(dark?'#38BDF8':seed.accentFill,dark?34:22)+');~8transform 320ms '+EASE+',opacity 320ms ease,filter 320ms ease}.dss-wing[data-focused="true"]{~d1;~t~y11px '+alpha(dark?'#38BDF8':seed.accentText,dark?68:48)+')}.dss-wing[data-side="left"][data-focused="true"]{~6translateX(-4px) translateY(-2px)}.dss-wing[data-side="right"][data-focused="true"]{~6translateX(4px) translateY(-2px)}.dss-crown{~cfixed;'+PN+'~k~gat);~d '+(dark?'0.84':'0.72')+';~t~y4px '+alpha(dark?'#38BDF8':seed.accentFill,dark?28:18)+');~8opacity 280ms ease,filter 280ms ease}.dss-crown[data-focused="true"]{~d1;~t~y9px '+alpha(dark?'#38BDF8':seed.accentText,dark?64:44)+')}.dss-facet-rail{~cfixed;'+PN+'~k~gat);~d '+(dark?'0.56':'0.48')+';~8opacity 340ms ease,filter 340ms ease}.dss-facet-rail[data-focused="true"]{~d '+(dark?'0.82':'0.72')+';~t~y8px '+alpha(dark?'#38BDF8':seed.accentText,dark?44:32)+')}.dss-filigree-pulse{stroke-dasharray:28 220;stroke-dashoffset:248;~d0}')
if(timing.animated){push('@keyframes dss-pulse-flow{0%{stroke-dashoffset:248;~d0}14%{~d.88}68%{~d.52}100%{stroke-dashoffset:0;~d0}}')
push('@keyframes dss-twinkle{0%,100%{~d.55;~6scale(.86)}50%{~d1;~6scale(1.12)}}.dss-filigree-pulse{~sdss-pulse-flow 7.2s cubic-bezier(.37,0,.63,1) infinite}.dss-pulse-2{animation-delay:-3.3s}.dss-star-twinkle,.dss-star-twinkle-2{transform-box:fill-box;transform-origin:center;~sdss-twinkle 4.6s ease-in-out infinite}')
push('.dss-star-twinkle-2{animation-duration:6.4s;animation-delay:-2.1s}')}
push('.dss-frame-corner{~cfixed;'+PN+'~k~gat);~d '+(dark?'0.26':'0.28')+'}.dss-companions{~cfixed;z-index:950;~l108px;'+PN+'overflow:visible}.dss-sprite-btn{~cabsolute;left:0;top:0;pointer-events:auto;cursor:grab;touch-action:none;user-select:none;~rnone;~2~5;~j0;~l108px;~iflex;align-items:flex-end;~ncenter;will-change:transform;~tdrop-shadow(0 5px 10px ~v2,10,28,.42))}.dss-sprite-btn[data-role="hero"]{~m100px;z-index:2}.dss-sprite-btn[data-role="pet"]{~m48px;z-index:1;image-rendering:pixelated}.dss-sprite-btn[data-bridge="native"]{image-rendering:pixelated}.dss-sprite-btn:hover{~tdrop-shadow(0 8px 14px '+alpha(seed.accentText,58)+')}.dss-sprite-btn[data-dragging="true"]{cursor:grabbing;z-index:5;~tdrop-shadow(0 18px 20px ~v2,10,28,.56))}.dss-sprite-body{~igrid;place-items:end center;transform-origin:center bottom;will-change:transform}.dss-hero-stage{~crelative;~m100px;~l108px;~iflex;align-items:flex-end;~ncenter;overflow:visible}.dss-hero-vid{~cabsolute;left:50%;bottom:-4px;~m192px;~l108px;~6translateX(-50%);object-fit:contain;~f;~8opacity 90ms ease}.dss-sprite-tip{~cabsolute;bottom:112px;left:50%;~6translateX(-50%);white-space:nowrap;~j4px 10px;~39px;~2~gbg);'+B+'~k~gt);~e11.5px;~7~gsh);'+PN+'}.dss-sprite-btn[data-role="pet"] .dss-sprite-tip{bottom:56px;~e10.5px;~j2px 7px}.dss-pet-ripple{~cabsolute;bottom:-2px;~m72px;~l18px;~3999px;~r2px solid ~gat);~70 0 14px '+alpha(seed.accentText,68)+';'+PN+'~sdss-ripple-out 580ms cubic-bezier(.16,1,.3,1) forwards}@keyframes dss-ripple-out{0%{~d.92;~6translateX(-50%) scale(.32)}100%{~d0;~6translateX(-50%) scale(1.7)}}.dss-settings{~igrid;gap:12px;max-~m680px}.dss-group{~igrid;gap:8px;~j11px;~312px;'+C+'~7~z~ghi)}.dss-group-title{~e11px;~p600;letter-spacing:.06em;text-~6uppercase;~k~gt3)}.dss-theme-grid{~igrid;grid-template-columns:repeat(2,1fr);gap:7px}.dss-theme-card{~x'+B+'~310px;~j7px 9px;'+TR+'~k~gt);text-align:left;'+FX+'gap:8px;~8border-color '+timing.micro+' ease,background-color '+timing.micro+' ease}.dss-theme-card:hover{~2~gh)}.dss-theme-card[data-active="true"]{~4~gat);~2 '+alpha(seed.accentFill,16)+'}.dss-swatch-orb{~m18px;~l18px;~3999px;flex:none;~q~v255,255,255,.34)}.dss-theme-name{~e12px;~p500;'+EL+'}.dss-accent-row{~iflex;flex-wrap:wrap;gap:6px}.dss-accent-chip{~x~iinline-flex;align-items:center;gap:5px;~j4px 9px;~3999px;'+B+TR+'~k~gt2);~e11.5px}.dss-accent-chip:hover{~2~gh);~k~gt)}.dss-accent-chip[data-active="true"]{~4~gat);~k~gt);~2 '+alpha(seed.accentFill,16)+'}.dss-dot{~m8px;~l8px;~3999px;flex:none}.dss-seg{~iflex;flex-wrap:wrap;gap:5px}.dss-seg-btn{~xflex:1 1 auto;~j5px 8px;~38px;~e11.5px;'+B+TR+'~k~gt2);text-align:center}.dss-seg-btn:hover{~2~gh);~k~gt)}.dss-seg-btn[data-active="true"]{~4~gat);~2~ga);~k~goa);~p500}.dss-row{'+FX+'~nspace-between;gap:10px;~j3px 0}.dss-row-label{~e12px;~k~gt2)}.dss-switch{~x~m34px;~l19px;~3999px;'+B+'~2~gh);~crelative;~j0;flex:none;~8background-color '+timing.micro+' ease,border-color '+timing.micro+' ease}.dss-switch[data-on="true"]{~2~ga);~4~ga)}.dss-switch-knob{~cabsolute;top:2px;left:2px;~m13px;~l13px;~3999px;~2#fff;~8transform '+timing.micro+' '+EASE+'}.dss-switch[data-on="true"] .dss-switch-knob{~6translateX(15px)}.dss-slider-row{~igrid;gap:3px}.dss-slider-head{~iflex;~nspace-between;~e11.5px;~k~gt2)}.dss-range{~m100%;accent-~k~ga);cursor:pointer}.dss-btn-row{~iflex;flex-wrap:wrap;gap:7px}.dss-btn{~xflex:1 1 auto;~j6px 10px;~39px;~e12px;~p500;'+B+'~2~gh);~k~gt);text-align:center}.dss-btn:hover{~4~gat)}.dss-btn-primary{~2~ga);~4~ga);~k~goa)}.dss-btn-danger{~k#f87171;~4~v248,113,113,.35);~2~v248,113,113,.08)}.dss-notice{~e11.5px;~k~gt3);~j6px 9px;~38px;~2~gh)}.dss-warn{~k#f59e0b;~q~v245,158,11,.32);~2~v245,158,11,.08)}.dss-file-input{~inone}')
return finCss(out,'')}
function openMediaDb(){return new Promise((resolve,reject)=>{if(typeof indexedDB==='undefined'){reject(new Error('IndexedDB unavailable'))
return}
try{const req=indexedDB.open(_MD,1)
req.onupgradeneeded=()=>{const db=req.result
if(!db.objectStoreNames.contains(_MS))db.createObjectStore(_MS)}
req.onsuccess=()=>resolve(req.result)
req.onerror=()=>reject(req.error||new Error('IndexedDB open failed'))
}catch(err){reject(err)}})}
function _cMM(){let _cR=null
let currentUrl=null
const listeners=[]
const notify=()=>{for(let i=0;i<listeners.length;i++){try{listeners[i](getInfo())
}catch{}}}
const revokeCurrent=()=>{if(currentUrl&&typeof URL!=='undefined'&&isFn(URL.revokeObjectURL)){try{URL.revokeObjectURL(currentUrl)
}catch{}}
currentUrl=null}
const getInfo=()=>({hasMedia:Boolean(_cR&&currentUrl),name:_cR?_cR.name:'',type:_cR?_cR.type:'',url:currentUrl,})
const setRecord=(record)=>{revokeCurrent()
_cR=record||null
if(_cR&&_cR.blob&&typeof URL!=='undefined'&&isFn(URL.createObjectURL)){try{currentUrl=URL.createObjectURL(_cR.blob)
}catch(err){currentUrl=null}}
notify()}
return{getInfo,subscribe(fn){if(typeof fn!=='function')return()=>{}
listeners.push(fn)
return()=>{const idx=listeners.indexOf(fn)
if(idx>=0)listeners.splice(idx,1)}},async load(){try{const db=await openMediaDb()
await new Promise((resolve)=>{const req=db.transaction(_MS,'readonly').objectStore(_MS).get(_MK)
req.onsuccess=()=>{if(req.result&&req.result.blob)setRecord(req.result)
resolve()}
req.onerror=()=>resolve()})
}catch{}
return getInfo()},async saveFile(file){if(!file)throw new Error('No file provided')
const record={blob:file,name:file.name||'wallpaper',type:file.type||''}
setRecord(record)
try{const db=await openMediaDb()
await new Promise((resolve)=>{const tx=db.transaction(_MS,'readwrite')
tx.objectStore(_MS).put(record,_MK)
tx.oncomplete=tx.onerror=()=>resolve()})
}catch{}
return getInfo()},async clear(){setRecord(null)
try{const db=await openMediaDb()
await new Promise((resolve)=>{const tx=db.transaction(_MS,'readwrite')
tx.objectStore(_MS).delete(_MK)
tx.oncomplete=tx.onerror=()=>resolve()})
}catch{}
return getInfo()},destroy(){revokeCurrent()
_cR=null
listeners.length=0},}}
function _sAC(doc,canvas,mode,seed,dark,animated){if(!canvas||!isFn(canvas.getContext))return()=>{}
const g=canvas.getContext('2d')
if(!g)return()=>{}
const win=(doc&&doc.defaultView)||(typeof window!=='undefined'?window:null)
let width=1280
let height=800
let rafId=0
let lastDraw=0
let stopped=false
const rgbAccent=parseHex(seed.accentText)
const rgbFill=parseHex(seed.accentFill)
const rgbText=parseHex(seed.text1)
const rgbCyan=dark?[56,189,248]:rgbFill
const rgbHi=dark?[224,242,254]:rgbAccent
const rgbIndigo=dark?[129,140,248]:[79,70,229]
const PI2=Math.PI*2
const rgba=(c,a)=>'rgba('+c[0]+','+c[1]+','+c[2]+','+a.toFixed(3)+')'
const glyphs='0123456789ABCDEFabcdef.:+*/=-<>[]'
const resize=()=>{width=(win&&win.innerWidth)||1280
height=(win&&win.innerHeight)||800
canvas.width=width
canvas.height=height}
resize()
const stars=[]
if(mode==='starfield'||mode==='liquid-sapphire'){const count=mode==='liquid-sapphire'?24:64
for(let i=0;i<count;i++){stars.push({x:((i*197.3+0.13)%1)*width,y:((i*353.7+0.27)%1)*height,r:mode==='liquid-sapphire'?0.85+(i%3)*0.5:0.8+(i%3)*0.65,vy:-0.09-(i%5)*0.04,vx:((i%7)-3)*0.025,phase:i*0.7,})}}
const GRID=32
const MAJOR=128
const pulses=[]
const flashes=[]
const pulsePalette=[rgbCyan,rgbAccent,rgbIndigo]
const _sP=(i,rnd)=>{const hz=i%2===0
const dir=hz?(i%4===0?0:1):i%4===1?2:3
const cg=Math.max(4,Math.floor(width/GRID))
const rg=Math.max(4,Math.floor(height/GRID))
const gx=Math.max(1,(((i*7+(rnd?3:Math.floor(Math.random()*cg)))%(cg-1))+1))*GRID
const gy=Math.max(1,(((i*5+(rnd?2:Math.floor(Math.random()*rg)))%(rg-1))+1))*GRID
return{x:hz?(rnd?((i*211)%Math.max(120,width)):dir===0?-40:width+40):gx,y:hz?gy:rnd?((i*157)%Math.max(120,height)):dir===2?-40:height+40,dir,spd:1.5+(i%4)*0.32,len:68+(i%3)*24,col:pulsePalette[i%3],cd:0,}}
if(mode==='liquid-sapphire'){for(let i=0;i<7;i++)pulses.push(_sP(i,true))}
const _dTA=(cx,cy,r1,r2,ang,ab)=>{const hd=isFn(g.setLineDash)
if(isFn(g.save))g.save()
g.strokeStyle=rgba(rgbCyan,ab)
g.lineWidth=0.9
if(hd)g.setLineDash([28,16,6,16])
g.beginPath()
g.arc(cx,cy,r1,ang,ang+Math.PI*1.45)
g.stroke()
g.strokeStyle=rgba(rgbIndigo,ab*0.85)
g.lineWidth=0.75
if(hd)g.setLineDash([6,14])
g.beginPath()
g.arc(cx,cy,r2,-ang*1.35,-ang*1.35+Math.PI*1.25)
g.stroke()
if(hd)g.setLineDash([])
g.strokeStyle=rgba(rgbCyan,ab*0.85)
g.lineWidth=0.7
g.beginPath()
for(let k=0;k<12;k++){const a=ang*0.5+(k*Math.PI)/6
const ca=Math.cos(a)
const sa=Math.sin(a)
const ln=k%3===0?7:3.5
g.moveTo(cx+ca*(r1-ln),cy+sa*(r1-ln))
g.lineTo(cx+ca*(r1+1.5),cy+sa*(r1+1.5))}
g.stroke()
g.fillStyle=rgba(rgbHi,ab*4.2)
g.beginPath()
g.arc(cx+Math.cos(ang)*r1,cy+Math.sin(ang)*r1,1.9,0,PI2)
g.fill()
if(isFn(g.restore))g.restore()}
const cols=Math.max(24,Math.floor(width/26))
const rows=Math.max(18,Math.floor(height/20))
const drawFrame=(ts)=>{g.clearRect(0,0,width,height)
if(mode==='liquid-sapphire'){const t=ts*0.00042
const bands=[[0.24,32,1.5,1,rgbAccent,26,dark?0.068:0.06],[0.45,40,1.2,-0.78,rgbFill,34,dark?0.075:0.056],[0.69,34,1.75,0.65,rgbIndigo,30,dark?0.06:0.048],[0.85,26,1.35,-0.92,rgbCyan,20,dark?0.065:0.052],]
for(let b=0;b<4;b++){const bd=bands[b]
const baseY=height*bd[0]
const grad=g.createLinearGradient(0,0,width,0)
grad.addColorStop(0,rgba(bd[4],0))
grad.addColorStop(0.22,rgba(bd[4],bd[6]))
grad.addColorStop(0.55,rgba(bd[4],bd[6]*1.45))
grad.addColorStop(0.82,rgba(bd[4],bd[6]))
grad.addColorStop(1,rgba(bd[4],0))
g.beginPath()
for(let x=0;x<=width;x+=48){const nx=x/Math.max(1,width)
const py=baseY+Math.sin(nx*PI2*bd[2]+t*bd[3]+b*1.4)*bd[1]+Math.cos(nx*Math.PI*3.1-t*bd[3]*0.7+b)*(bd[1]*0.42)
if(x===0)g.moveTo(x,py)
else g.lineTo(x,py)}
g.strokeStyle=grad
g.lineWidth=bd[5]
g.lineCap='round'
g.stroke()
g.strokeStyle=rgba(bd[4],bd[6]*2)
g.lineWidth=1.05
g.stroke()}
const midX=width*0.52
const midY=height*0.48
const maxD=Math.hypot(midX,midY)||1
g.lineWidth=0.85
for(let gx=MAJOR;gx<width;gx+=MAJOR){for(let gy=MAJOR;gy<height;gy+=MAJOR){const ra=(dark?0.08:0.09)+(Math.hypot(gx-midX,gy-midY)/maxD)*(dark?0.14:0.12)
g.strokeStyle=rgba(rgbCyan,ra)
g.beginPath()
g.moveTo(gx-3.5,gy)
g.lineTo(gx+3.5,gy)
g.moveTo(gx,gy-3.5)
g.lineTo(gx,gy+3.5)
g.stroke()}}
const arcBase=dark?0.11:0.095
const ang=animated?ts*0.000048:0.35
_dTA(width*0.87,height*0.22,224,178,ang,arcBase)
_dTA(width*0.13,height*0.84,166,126,-ang*1.15+1.1,arcBase*0.88)
for(let i=0;i<pulses.length;i++){const p=pulses[i]
const dx=p.dir===0?1:p.dir===1?-1:0
const dy=p.dir===2?1:p.dir===3?-1:0
if(animated){p.x+=dx*p.spd
p.y+=dy*p.spd
if(p.cd>0)p.cd--
const nx=Math.round(p.x/MAJOR)*MAJOR
const ny=Math.round(p.y/MAJOR)*MAJOR
if(p.cd===0&&Math.abs(p.x-nx)<p.spd*0.65&&Math.abs(p.y-ny)<p.spd*0.65&&p.x>64&&p.x<width-64&&p.y>64&&p.y<height-64){if(Math.random()<0.38){p.x=nx
p.y=ny
p.dir=p.dir<2?(Math.random()<0.5?2:3):Math.random()<0.5?0:1
p.cd=28
if(flashes.length<12)flashes.push({x:nx,y:ny,age:0,max:24,col:p.col})
}else{p.cd=16}}
if(p.x<-120||p.x>width+120||p.y<-120||p.y>height+120){pulses[i]=_sP(i,false)
continue}}
const tx=p.x-dx*p.len
const ty=p.y-dy*p.len
const pg=g.createLinearGradient(p.x,p.y,tx,ty)
pg.addColorStop(0,rgba(rgbHi,dark?0.82:0.68))
pg.addColorStop(0.28,rgba(p.col,dark?0.48:0.38))
pg.addColorStop(1,rgba(p.col,0))
g.strokeStyle=pg
g.lineWidth=1.4
g.lineCap='round'
g.beginPath()
g.moveTo(p.x,p.y)
g.lineTo(tx,ty)
g.stroke()
g.fillStyle=rgba(rgbHi,dark?0.9:0.72)
g.beginPath()
g.arc(p.x,p.y,1.75,0,PI2)
g.fill()}
for(let i=flashes.length-1;i>=0;i--){const f=flashes[i]
const k=f.age/f.max
g.strokeStyle=rgba(f.col,(1-k)*(dark?0.52:0.42))
g.lineWidth=0.9
g.beginPath()
g.arc(f.x,f.y,2.5+k*13,0,PI2)
g.stroke()
if(++f.age>=f.max)flashes.splice(i,1)}
for(let i=0;i<stars.length;i++){const s=stars[i]
if(animated){s.y+=s.vy
s.x+=s.vx
if(s.y<-6)s.y=height+6
if(s.x<-6)s.x=width+6
if(s.x>width+6)s.x=-6}
g.fillStyle=rgba(i%2===0?rgbCyan:rgbFill,(dark?0.26:0.22)*(0.35+0.65*Math.sin(ts*0.0014+s.phase)))
g.beginPath()
g.arc(s.x,s.y,s.r,0,PI2)
g.fill()}
return}
if(mode==='matrix-mist'){g.font='11px "Cascadia Mono", Consolas, monospace'
const tick=Math.floor(ts/900)
const baseAlpha=dark?0.11:0.085
for(let r=0;r<rows;r++){for(let c=0;c<cols;c++){const hash=Math.sin((r*73+c*37+tick*0.4)*12.9898)*43758.5453
const frac=hash-Math.floor(hash)
if(frac<0.36)continue
const hi=frac>0.92
g.fillStyle=rgba(hi?rgbAccent:rgbText,hi?baseAlpha*2.2:baseAlpha*(0.48+frac*0.65))
g.fillText(glyphs[Math.floor(frac*glyphs.length)%glyphs.length],c*26+8,r*20+14)}}
return}
for(let i=0;i<stars.length;i++){const s=stars[i]
if(animated){s.y+=s.vy
if(s.y<-4)s.y=height+4}
g.fillStyle=rgba(i%3===0?rgbAccent:rgbText,(dark?0.28:0.22)*(0.45+0.55*Math.sin(ts*0.0012+s.phase)))
g.beginPath()
g.arc(s.x,s.y,s.r,0,PI2)
g.fill()}}
drawFrame(0)
const loop=(ts)=>{if(stopped)return
if(doc&&doc.hidden){rafId=0
return}
const interval=mode==='matrix-mist'?700:mode==='liquid-sapphire'?40:55
if(ts-lastDraw>=interval){lastDraw=ts
drawFrame(ts)}
if(typeof requestAnimationFrame==='function')rafId=requestAnimationFrame(loop)}
const onVis=()=>{if(stopped||!animated)return
if(!doc.hidden&&!rafId&&typeof requestAnimationFrame==='function'){rafId=requestAnimationFrame(loop)}}
if(animated&&typeof requestAnimationFrame==='function'){rafId=requestAnimationFrame(loop)}
if(win&&isFn(win.addEventListener))win.addEventListener('resize',resize)
if(doc&&isFn(doc.addEventListener))doc.addEventListener('visibilitychange',onVis)
return()=>{stopped=true
if(rafId&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(rafId)
if(win&&isFn(win.removeEventListener))win.removeEventListener('resize',resize)
if(doc&&isFn(doc.removeEventListener))doc.removeEventListener('visibilitychange',onVis)}}
function _mWP(doc,mode,mediaInfo,seed,dark,animated){if(!doc||!doc.body||!doc.createElement||mode==='none')return()=>{}
const stale=doc.querySelectorAll?doc.querySelectorAll('['+_WP+']'):[]
for(let i=0;i<stale.length;i++){if(stale[i]&&typeof stale[i].remove==='function')stale[i].remove()}
const container=doc.createElement('div')
container.setAttribute(_WP,mode)
container.setAttribute('aria-hidden','true')
if(mode==='liquid-sapphire'||mode==='aurora'||mode==='frost-caustic'){const flow=doc.createElement('div')
flow.setAttribute('class','dss-wp-flow')
const orbs=['dss-flow-a','dss-flow-b','dss-flow-c']
for(let i=0;i<orbs.length;i++){const orb=doc.createElement('div')
orb.setAttribute('class','dss-flow-orb '+orbs[i])
flow.appendChild(orb)}
container.appendChild(flow)}
let stopCanvas=null
if(mode==='liquid-sapphire'||mode==='matrix-mist'||mode==='starfield'){const canvas=doc.createElement('canvas')
canvas.setAttribute('class','dss-wp-canvas')
container.appendChild(canvas)
stopCanvas=_sAC(doc,canvas,mode,seed,dark,animated)
}else if(mode==='custom'&&mediaInfo&&mediaInfo.hasMedia&&mediaInfo.url){const isVideo=String(mediaInfo.type||'').toLowerCase().startsWith('video/')
if(isVideo){const video=doc.createElement('video')
video.setAttribute('class','dss-wp-media')
video.setAttribute('src',mediaInfo.url)
video.setAttribute('autoplay','')
video.setAttribute('loop','')
video.setAttribute('muted','')
video.setAttribute('playsinline','')
video.muted=true
container.appendChild(video)
}else{const img=doc.createElement('img')
img.setAttribute('class','dss-wp-media')
img.setAttribute('src',mediaInfo.url)
img.setAttribute('alt','')
container.appendChild(img)}}
const scrim=doc.createElement('div')
scrim.setAttribute('class','dss-wp-scrim')
container.appendChild(scrim)
if(mode==='liquid-sapphire'||mode==='matrix-mist'||mode==='frost-caustic'){const addLayer=(cls)=>{const el=doc.createElement('div')
el.setAttribute('class',cls)
container.appendChild(el)}
addLayer('dss-wp-grid')
addLayer('dss-wp-probe')
if(mode==='liquid-sapphire'||mode==='frost-caustic')addLayer('dss-wp-sweep')}
if(doc.body.firstChild)doc.body.insertBefore(container,doc.body.firstChild)
else doc.body.appendChild(container)
return()=>{if(stopCanvas)stopCanvas()
if(container.parentNode&&container.parentNode.removeChild)container.parentNode.removeChild(container)
else if(isFn(container.remove))container.remove()}}
const FONT_STACK='"Segoe UI Variable Text", "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif'
const MONO_STACK='"Cascadia Mono", "JetBrains Mono", "SF Mono", "Fira Code", Consolas, "Liberation Mono", Menlo, monospace'
const FAMILY_MARKERS=['-apple-system','BlinkMacSystemFont','"SF Mono"','"Montserrat"','monospace','sans-serif']
function _cMS(doc,id){const host=doc&&(doc.head||doc.documentElement)
let el=doc&&doc.getElementById?doc.getElementById(id):null
if(!el&&doc&&doc.createElement){el=doc.createElement('style')
el.setAttribute('id',id)
el.setAttribute('data-plugin',PLUGIN_ID)
el.setAttribute('type','text/css')}
return{set(css){if(!el||!host)return
if(!css){if(el.parentNode&&el.parentNode.removeChild)el.parentNode.removeChild(el)
else if(isFn(el.remove))el.remove()
el.textContent=''
return}
if(isFn(host.appendChild))host.appendChild(el)
el.textContent=css},destroy(){if(!el)return
if(el.parentNode&&el.parentNode.removeChild)el.parentNode.removeChild(el)
else if(isFn(el.remove))el.remove()},}}
function readScheme(doc){try{const win=(doc&&doc.defaultView)||(typeof window!=='undefined'?window:null)
if(win&&isFn(win.getComputedStyle)&&doc.documentElement){const value=win.getComputedStyle(doc.documentElement).colorScheme
if(value==='dark'||value==='light')return value}
}catch{}
try{if(doc&&doc.body&&doc.body.getAttribute&&doc.body.getAttribute('data-ds-dark-theme')==='true'){return'dark'}
}catch{}
try{if(typeof matchMedia==='function'&&matchMedia('(prefers-color-scheme: dark)').matches)return'dark'
}catch{}
return'light'}
function watchScheme(doc,onChange){if(!doc||!doc.documentElement)return()=>{}
let last=readScheme(doc)
const fire=()=>{const now=readScheme(doc)
if(now===last)return
last=now
onChange(now)}
let observer=null
if(typeof MutationObserver!=='undefined'){observer=new MutationObserver(fire)
observer.observe(doc.documentElement,{attributes:true,attributeFilter:['style','data-ds-theme-source','class'],})
if(doc.body){observer.observe(doc.body,{attributes:true,attributeFilter:['style','data-ds-dark-theme','class'],})}}
let mql=null
const onMql=()=>fire()
try{if(typeof matchMedia==='function'){mql=matchMedia('(prefers-color-scheme: dark)')
if(mql&&isFn(mql.addEventListener))mql.addEventListener('change',onMql)}
}catch(err){mql=null}
return()=>{if(observer)observer.disconnect()
if(mql&&isFn(mql.removeEventListener))mql.removeEventListener('change',onMql)}}
function _sRO(doc){const html=doc&&doc.documentElement
if(!html||!html.style||!isFn(html.style.setProperty))return
const rect=(el)=>(el&&isFn(el.getBoundingClientRect)?el.getBoundingClientRect():null)
const main=doc.querySelector?doc.querySelector('[data-dsh-center-col]'):null
const frame=doc.querySelector?doc.querySelector('[data-rightbar-collapsed]'):null
const mainRect=rect(main)
const frameRect=rect(frame)
if(!mainRect||!frameRect)return
const right=Math.max(0,Math.round(frameRect.right-mainRect.right))
html.style.setProperty('--dss-right-offset',right+14+'px')}
function _cRO(doc){const html=doc&&doc.documentElement
if(html&&html.style&&isFn(html.style.removeProperty)){html.style.removeProperty('--dss-right-offset')}}
function _wRO(doc,onChange){if(!doc||!doc.documentElement)return()=>{}
let observer=null
const frame=doc.querySelector?doc.querySelector('[data-rightbar-collapsed]'):null
if(typeof MutationObserver!=='undefined'&&frame){observer=new MutationObserver(onChange)
observer.observe(frame,{attributes:true,attributeFilter:['data-rightbar-collapsed','style','class']})}
let ro=null
if(typeof ResizeObserver!=='undefined'){ro=new ResizeObserver(onChange)
const main=doc.querySelector?doc.querySelector('[data-dsh-center-col]'):null
if(frame)ro.observe(frame)
if(main)ro.observe(main)}
const win=doc.defaultView||(typeof window!=='undefined'?window:null)
const hasResize=win&&isFn(win.addEventListener)
if(hasResize)win.addEventListener('resize',onChange)
return()=>{if(observer)observer.disconnect()
if(ro)ro.disconnect()
if(hasResize)win.removeEventListener('resize',onChange)}}
function _rFV(value,stack,mono){if(!value)return null
if(value.indexOf('"Segoe UI Variable Text"')>=0||value.indexOf('"Cascadia Mono"')>=0)return null
let index=-1
for(let i=0;i<FAMILY_MARKERS.length;i++){const at=value.indexOf(FAMILY_MARKERS[i])
if(at>=0&&(index<0||at<index))index=at}
if(index<0)return null
const head=value.slice(0,index)
const tail=value.slice(index)
if(/^\s*"Montserrat"/.test(tail))return head+'"Montserrat", '+stack
const isMono=/SF Mono|JetBrains Mono|Courier|monospace/i.test(tail)
return head+(isMono?mono:stack)}
function _cFM(doc){const originals=new Map()
let active=false
const applyNow=()=>{const decl=doc&&doc.body&&doc.body.style
if(!decl||!isFn(decl.getPropertyValue))return
const names=[]
for(let i=0;i<decl.length;i++)names.push(decl[i])
for(let i=0;i<names.length;i++){const name=names[i]
if(!/^--(dsw-font|dsh-font-family|ds-font-family)/.test(name))continue
const raw=String(decl.getPropertyValue(name)).trim()
const next=_rFV(raw,FONT_STACK,MONO_STACK)
if(next&&next!==raw){originals.set(name,raw)
decl.setProperty(name,next)}}}
const restoreNow=()=>{const decl=doc&&doc.body&&doc.body.style
if(decl&&isFn(decl.setProperty)){originals.forEach((raw,name)=>decl.setProperty(name,raw))}
originals.clear()}
let observer=null
if(typeof MutationObserver!=='undefined'&&doc&&doc.body){observer=new MutationObserver(()=>{if(!active)return
applyNow()})
observer.observe(doc.body,{attributes:true,attributeFilter:['style']})}
return{setEnabled(enabled){const next=Boolean(enabled)
if(next){active=true
applyNow()
}else{active=false
restoreNow()}},destroy(){active=false
if(observer)observer.disconnect()
restoreNow()},}}
function _cPG(doc){const win=typeof window!=='undefined'&&isFn(window.addEventListener)
?window
:doc&&doc.defaultView
?doc.defaultView
:null
const touched=new Set()
let enabled=false
let rafId=0
let px=-9999
let py=-9999
const clearElement=(el)=>{if(!el||!el.style||!isFn(el.style.removeProperty))return
el.style.removeProperty('--dss-mx')
el.style.removeProperty('--dss-my')
el.style.removeProperty('--dss-ma')}
const clearGlobal=()=>{const html=doc&&doc.documentElement
if(!html||!html.style||!isFn(html.style.removeProperty))return
html.style.removeProperty('--dss-gx')
html.style.removeProperty('--dss-gy')
html.style.removeProperty('--dss-ga')}
const clearAll=()=>{touched.forEach((el)=>clearElement(el))
touched.clear()
clearGlobal()}
const distToRect=(x,y,r)=>{const dx=x<r.left?r.left-x:x>r.right?x-r.right:0
const dy=y<r.top?r.top-y:y>r.bottom?y-r.bottom:0
return Math.sqrt(dx*dx+dy*dy)}
const updateFrame=()=>{rafId=0
if(!enabled||!doc||!isFn(doc.querySelectorAll))return
const html=doc.documentElement
if(html&&html.style&&isFn(html.style.setProperty)){html.style.setProperty('--dss-gx',Math.round(px)+'px')
html.style.setProperty('--dss-gy',Math.round(py)+'px')
html.style.setProperty('--dss-ga','1')}
const radius=165
const targets=doc.querySelectorAll('[data-composer-card], .dss-dash, .dss-drawer')
for(let i=0;i<targets.length;i++){const el=targets[i]
if(!el||!isFn(el.getBoundingClientRect)||!el.style)continue
const r=el.getBoundingClientRect()
if(r.width<=0||r.height<=0)continue
const dist=distToRect(px,py,r)
if(dist<=radius){const alphaVal=Math.max(0.12,1-dist/radius)
el.style.setProperty('--dss-mx',Math.round(px-r.left)+'px')
el.style.setProperty('--dss-my',Math.round(py-r.top)+'px')
el.style.setProperty('--dss-ma',alphaVal.toFixed(3))
touched.add(el)
}else if(touched.has(el)){el.style.setProperty('--dss-ma','0')}}}
const onMove=(event)=>{if(!enabled||!event)return
px=event.clientX
py=event.clientY
if(!rafId){if(typeof requestAnimationFrame==='function')rafId=requestAnimationFrame(updateFrame)
else updateFrame()}}
const onLeave=()=>{px=-9999
py=-9999
const html=doc&&doc.documentElement
if(html&&html.style&&isFn(html.style.setProperty))html.style.setProperty('--dss-ga','0')
touched.forEach((el)=>{if(el&&el.style&&isFn(el.style.setProperty))el.style.setProperty('--dss-ma','0')})}
if(win&&isFn(win.addEventListener)){win.addEventListener('pointermove',onMove,{passive:true})
win.addEventListener('pointerleave',onLeave)
win.addEventListener('blur',onLeave)}
return{setEnabled(next){enabled=Boolean(next)
if(!enabled)clearAll()},destroy(){enabled=false
if(rafId&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(rafId)
rafId=0
if(win&&isFn(win.removeEventListener)){win.removeEventListener('pointermove',onMove)
win.removeEventListener('pointerleave',onLeave)
win.removeEventListener('blur',onLeave)}
clearAll()},}}
function clampNum(value,min,max,fallback){if(typeof value!=='number'||!isFinite(value))return fallback
if(value<min||value>max)return fallback
return value}
function sanitizePrefs(raw){const prefs=Object.assign({},_DP)
if(raw&&typeof raw==='object'){const keys=Object.keys(_DP)
for(let i=0;i<keys.length;i++){const key=keys[i]
const value=raw[key]
if(typeof value===typeof _DP[key])prefs[key]=value}}
if(!findTheme(prefs.theme))prefs.theme=_DP.theme
if(VALID_COLOR_MODES.indexOf(prefs.colorMode)<0)prefs.colorMode=_DP.colorMode
if(!ACCENTS.some((a)=>a.id===prefs.accent))prefs.accent=_DP.accent
if(_VC.indexOf(prefs.corners)<0)prefs.corners=_DP.corners
if(_VM.indexOf(prefs.motion)<0)prefs.motion=_DP.motion
if(_VW.indexOf(prefs.wallpaper)<0)prefs.wallpaper=_DP.wallpaper
prefs.surfaceIntensity=clampNum(prefs.surfaceIntensity,0,1,_DP.surfaceIntensity)
prefs.wallpaperBlur=clampNum(prefs.wallpaperBlur,0,36,_DP.wallpaperBlur)
prefs.wallpaperBrightness=clampNum(prefs.wallpaperBrightness,0.35,1.25,_DP.wallpaperBrightness)
prefs.wallpaperScrim=clampNum(prefs.wallpaperScrim,0.15,0.95,_DP.wallpaperScrim)
return prefs}
function readHostConfig(configForms){try{if(!configForms||!isFn(configForms.get))return null
const form=configForms.get(PLUGIN_ID)
if(!form||form.status==='unavailable')return null
const val=isFn(form.getValue)?form.getValue():form.value
return val&&typeof val==='object'?val:null
}catch(err){return null}}
function writeHostConfig(configForms,prefs){try{if(!configForms||!isFn(configForms.get))return false
const form=configForms.get(PLUGIN_ID)
if(!form||form.status==='unavailable')return false
if(isFn(form.setValue)){form.setValue(prefs)
return true}
if(isFn(form.save)){form.save(prefs)
return true}
return false
}catch(err){return false}}
function createStore(storage,configForms){let prefs=sanitizePrefs(null)
let storageChannel='memory'
const listeners=[]
const read=()=>{const hostData=readHostConfig(configForms)
if(hostData){prefs=sanitizePrefs(hostData)
storageChannel='configForms'
return}
try{const raw=storage&&isFn(storage.getItem)?storage.getItem(_SK):null
if(raw){prefs=sanitizePrefs(JSON.parse(raw))
storageChannel='localStorage'
}else if(storage&&isFn(storage.setItem)){storageChannel='localStorage'}
}catch(err){prefs=sanitizePrefs(null)}}
const write=()=>{const hostSaved=writeHostConfig(configForms,prefs)
if(hostSaved)storageChannel='configForms'
try{if(storage&&isFn(storage.setItem)){storage.setItem(_SK,JSON.stringify(prefs))
if(!hostSaved)storageChannel='localStorage'}
}catch{}}
const notify=()=>{for(let i=0;i<listeners.length;i++){try{listeners[i](prefs)
}catch{}}}
read()
return{get(){return prefs},channel(){return storageChannel},set(patch){if(!patch||typeof patch!=='object')return
const next=Object.assign({},prefs)
let changed=false
const keys=Object.keys(patch)
for(let i=0;i<keys.length;i++){const key=keys[i]
if(!(key in _DP))continue
const value=patch[key]
if(typeof value!==typeof _DP[key])continue
if(next[key]===value)continue
next[key]=value
changed=true}
if(!changed)return
prefs=sanitizePrefs(next)
write()
notify()},reset(){prefs=sanitizePrefs(null)
write()
notify()},exportJson(){return JSON.stringify({schema:PLUGIN_ID,version:VERSION,prefs},null,2)},importJson(rawText){try{const parsed=typeof rawText==='string'?JSON.parse(rawText):rawText
if(!parsed||typeof parsed!=='object')return false
const candidate=parsed.prefs&&typeof parsed.prefs==='object'?parsed.prefs:parsed
if(typeof candidate!=='object')return false
const hasValidKey=Object.keys(candidate).some((k)=>k in _DP)
if(!hasValidKey)return false
prefs=sanitizePrefs(candidate)
write()
notify()
return true
}catch(err){return false}},subscribe(listener){if(typeof listener!=='function')return()=>{}
listeners.push(listener)
return()=>{const idx=listeners.indexOf(listener)
if(idx>=0)listeners.splice(idx,1)}},}}
function _dEr(error){return error instanceof Error?error.message:String(error)}
function _rSv(ctx,name){if(!ctx)return undefined
try{if(isFn(ctx.get)){const value=ctx.get(name)
if(value!==undefined)return value}
}catch{}
try{return ctx[name]
}catch(err){return undefined}}
function listRegistry(ctx){try{const store=ctx&&ctx.reflect&&ctx.reflect.store
if(!store)return[]
return Reflect.ownKeys(store)
.map((key)=>String(key))
.sort()
}catch(err){return[]}}
function addCheck(report,name,ok,detail){report.checks.push({name,ok:Boolean(ok),detail:detail===undefined?'':String(detail)})}
function _cTD(_tS,overrideKeys){const result={checked:false,hostCount:-1,unknownAlias:[],drifted:false}
if(!_tS||!isFn(_tS.exportInspectTokens))return result
try{const inspect=_tS.exportInspectTokens()
if(!Array.isArray(inspect))return result
result.checked=true
result.hostCount=inspect.length
const hostNames=new Set()
for(let i=0;i<inspect.length;i++){if(inspect[i]&&typeof inspect[i].name==='string')hostNames.add(inspect[i].name)}
const realCatalog=Array.from(hostNames).some((n)=>n==='--dsw-alias-bg-base'||n==='--dsw-alias-label-primary')
if(!realCatalog)return result
for(let i=0;i<overrideKeys.length;i++){const key=overrideKeys[i]
if(key.indexOf('--dsw-alias-')===0&&!hostNames.has(key)){result.unknownAlias.push(key)}}
result.drifted=result.unknownAlias.length>0
}catch{}
return result}
function _dSC(doc){const seen=new Set()
if(!doc)return{conflict:false,reasons:[]}
try{const html=doc.documentElement
const body=doc.body
if(html&&html.getAttribute){const legacy=html.getAttribute('data-dsh-skin')
if(legacy)seen.add('html[data-dsh-skin='+legacy+']')}
if(body&&body.getAttribute){const dsSkin=body.getAttribute('data-ds-skin')
if(dsSkin)seen.add('body[data-ds-skin='+dsSkin+']')}
if(doc.querySelectorAll){const styles=doc.querySelectorAll('style[data-plugin]')
for(let i=0;i<styles.length;i++){const plugin=styles[i].getAttribute&&styles[i].getAttribute('data-plugin')
if(plugin&&plugin!==PLUGIN_ID&&plugin.indexOf('@deepseek-ai/')!==0&&/skin|theme|appearance/i.test(plugin)){seen.add('style[data-plugin='+plugin+']')}}}
}catch{}
const reasons=Array.from(seen)
return{conflict:reasons.length>0,reasons}}
function _eLs(svc,propNames){if(!svc)return[]
for(let i=0;i<propNames.length;i++){const k=propNames[i]
try{const v=typeof svc[k]==='function'?svc[k]():svc[k]
if(Array.isArray(v))return v
if(v&&typeof v==='object'){if(Array.isArray(v.items))return v.items
if(Array.isArray(v.list))return v.list
if(Array.isArray(v.sessions))return v.sessions
if(Array.isArray(v.workspaces))return v.workspaces
if(v instanceof Map)return Array.from(v.values())}
}catch{}}
return[]}
function _pRA(text,nowMs){if(!text)return null
const s=String(text).trim()
const rules=[[/(\d+)\s*(?:m|min|分钟)/i,6e4],[/(\d+)\s*(?:h|hr|小时)/i,36e5],[/(\d+)\s*(?:d|天)/i,864e5],[/(\d+)\s*(?:w|周)/i,6048e5],[/(\d+)\s*(?:mo|个月)/i,2592e6],]
for(let i=0;i<rules.length;i++){const m=s.match(rules[i][0])
if(m)return nowMs-Number(m[1])*rules[i][1]}
if(/刚刚|just now|今天|today/i.test(s))return nowMs
if(/昨天|yesterday/i.test(s))return nowMs-864e5
return null}
function _cWS(ctx,doc){const now=new Date()
const nowMs=now.getTime()
const dayMs=86400*1000
const dayKey=(ts)=>{const d=new Date(ts)
return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
const sessionsSvc=_rSv(ctx,'sessions')
const workspacesSvc=_rSv(ctx,'workspaces')
const rawSessions=_eLs(sessionsSvc,['getSessions','list','getSnapshot','snapshot','sessions','items'])
const rawWorkspaces=_eLs(workspacesSvc,['getWorkspaces','list','getSnapshot','snapshot','workspaces','items'])
const timestamps=[]
for(let i=0;i<rawSessions.length;i++){const item=rawSessions[i]
if(!item||typeof item!=='object')continue
const ts=item.updatedAt||item.lastActiveAt||item.createdAt||item.timestamp
if(typeof ts==='number'&&ts>1e12)timestamps.push(ts)
else if(typeof ts==='number'&&ts>1e9)timestamps.push(ts*1000)
else if(typeof ts==='string'){const parsed=Date.parse(ts)
if(!isNaN(parsed))timestamps.push(parsed)}}
const workspaceNames=[]
for(let i=0;i<rawWorkspaces.length;i++){const w=rawWorkspaces[i]
const label=(w&&(w.name||w.title||w.label||w.path))||''
if(label&&workspaceNames.indexOf(String(label))<0)workspaceNames.push(String(label))}
let sessionCount=rawSessions.length
if(sessionCount===0&&doc&&doc.querySelector){const port=doc.querySelector('[data-sidebar-scrollport]')
if(port&&port.querySelectorAll){const rows=port.querySelectorAll('[role="treeitem"], [data-slot="sidebar.session.row.leading"]')
if(rows.length>0){sessionCount=rows.length
for(let i=0;i<rows.length;i++){const txt=rows[i].textContent||''
const ts=_pRA(txt,nowMs)
if(ts)timestamps.push(ts)}}
if(workspaceNames.length===0){const wsNodes=port.querySelectorAll('[data-slot="sidebar.workspaces"] button, [data-slot="sidebar.workspaces"] [role="treeitem"]')
for(let i=0;i<wsNodes.length&&workspaceNames.length<12;i++){const line=String(wsNodes[i].textContent||'').trim().split('\n')[0].trim()
if(line&&line.length<=42&&workspaceNames.indexOf(line)<0)workspaceNames.push(line)}}}}
const dayCounts=new Map()
let recent7d=0
let recent30d=0
for(let i=0;i<timestamps.length;i++){const ts=timestamps[i]
const key=dayKey(ts)
dayCounts.set(key,(dayCounts.get(key)||0)+1)
if(nowMs-ts<=7*dayMs)recent7d++
if(nowMs-ts<=30*dayMs)recent30d++}
const todayKey=dayKey(nowMs)
if(!dayCounts.has(todayKey))dayCounts.set(todayKey,1)
const weeks=18
const totalDays=weeks*7
const cells=[]
let maxCount=1
for(let offset=totalDays-1;offset>=0;offset--){const ts=nowMs-offset*dayMs
const key=dayKey(ts)
const count=dayCounts.get(key)||0
if(count>maxCount)maxCount=count
cells.push({date:key,count})}
for(let i=0;i<cells.length;i++){const c=cells[i].count
cells[i].level=c===0?0:Math.min(4,Math.max(1,Math.ceil((c/maxCount)*4)))}
return{sessions:Math.max(sessionCount,timestamps.length),workspaces:workspaceNames.length,workspaceNames:workspaceNames.slice(0,8),activeDays:dayCounts.size,recent7d:Math.max(recent7d,1),recent30d:Math.max(recent30d,recent7d,1),heatmap:cells,}}
function _rHP(ctx,requireFn,doc,overrideKeys,report){const theme=_rSv(ctx,'theme')
addCheck(report,'theme.service',Boolean(theme),theme?'ctx.theme present':'ctx.theme missing')
if(theme){try{const snap=isFn(theme.getTheme)?theme.getTheme():undefined
addCheck(report,'theme.getTheme',Boolean(snap),snap?'snapshot ok':'no snapshot')
if(snap){report.themeSnapshot={preference:snap.preference,fontSize:snap.fontSize,activeId:snap.active&&snap.active.id,activeColorScheme:snap.active&&snap.active.colorScheme,themeIds:Array.isArray(snap.themes)?snap.themes.map((item)=>item&&item.id):[],revision:snap.revision,}}
}catch(err){addCheck(report,'theme.getTheme',false,_dEr(err))}
try{const tokens=isFn(theme.exportInspectTokens)?theme.exportInspectTokens():undefined
const count=Array.isArray(tokens)?tokens.length:-1
report.tokens=count
report.themeTokens=count
if(Array.isArray(tokens)){report.themeTokenNames=tokens.slice(0,_TL).map((tok)=>tok&&tok.name)}
addCheck(report,'theme.exportInspectTokens',count>=0,'tokens='+count)
}catch(err){addCheck(report,'theme.exportInspectTokens',false,_dEr(err))}
try{const dispose=isFn(theme.overrideTokens)?theme.overrideTokens(_PL,{}):undefined
const ok=typeof dispose==='function'
if(ok)dispose()
addCheck(report,'theme.overrideTokens',ok,ok?'empty layer ok':'no disposer')
}catch(err){addCheck(report,'theme.overrideTokens',false,_dEr(err))}
addCheck(report,'theme.register',isFn(theme.register),'typeof register')
addCheck(report,'theme.setTheme',isFn(theme.setTheme),'typeof setTheme')
const apiNames=new Set()
try{const proto=Object.getPrototypeOf(theme)
if(proto&&proto!==Object.prototype){Object.getOwnPropertyNames(proto).forEach((n)=>apiNames.add(n))}
}catch{}
try{Object.keys(theme).forEach((n)=>{if(typeof theme[n]==='function')apiNames.add(n)})
}catch{}
report.themeApi=Array.from(apiNames)
.filter((n)=>n!=='constructor')
.sort()}
const slots=_rSv(ctx,'slots')
addCheck(report,'slots.register',Boolean(slots)&&isFn(slots.register),'ctx.slots.register')
addCheck(report,'slots.inject',Boolean(slots)&&isFn(slots.inject),'ctx.slots.inject')
addCheck(report,'settings.configForms',Boolean(_rSv(ctx,'configForms')),'ctx.configForms')
for(let i=0;i<_SV.length;i++){const s=_SV[i]
report.services[s]=Boolean(_rSv(ctx,s))}
report.locale=Boolean(_rSv(ctx,'locale')||_rSv(ctx,'i18n'))
report.registry=listRegistry(ctx)
const modIds=['react','@deepseek-ai/dsh-client-ui-primitives']
for(let i=0;i<modIds.length;i++){const id=modIds[i]
try{const mod=requireFn(id)
addCheck(report,'require:'+id,Boolean(mod),'resolved')
}catch(err){addCheck(report,'require:'+id,false,_dEr(err))}}
report.drift=_cTD(theme,overrideKeys)
report.conflict=_dSC(doc)}
function createUi(deps){const h=deps.createElement
const d=(c,...k)=>h('div',c?{className:c}:null,...k)
const b=(c,onClick,...k)=>h('button',{type:'button',className:c,onClick},...k)
const gt=(label)=>d('dss-group-title',label)
const useState=deps.useState
const useEffect=deps.useEffect
const useRef=deps.useRef
const store=deps.store
const media=deps.media
const getDiagnostics=deps.getDiagnostics
const getStats=deps.getStats
const getComposerGeo=deps.getComposerGeo
const getLang=deps.getLang
function usePrefs(){const[prefs,setPrefs]=useState(store.get())
useEffect(()=>store.subscribe(setPrefs),[])
return[prefs,store.set]}
function useMediaInfo(){const[info,setInfo]=useState(media.getInfo())
useEffect(()=>media.subscribe(setInfo),[])
return info}
function _GI(props){const size=(props&&props.size)||16
return h('svg',{width:size,height:size,viewBox:'0 0 24 24',fill:'none','aria-hidden':'true'},h('polygon',{points:'7,2.5 17,2.5 21.5,8.5 12,21.5 2.5,8.5',stroke:'currentColor',strokeWidth:'1.7',strokeLinejoin:'round',fill:'currentColor',fillOpacity:'0.18',}),h('polyline',{points:'2.5,8.5 21.5,8.5',stroke:'currentColor',strokeWidth:'1.2',strokeOpacity:'0.75'}),h('polyline',{points:'7,2.5 9.2,8.5 12,21.5 14.8,8.5 17,2.5',stroke:'currentColor',strokeWidth:'1.2',strokeOpacity:'0.75',strokeLinejoin:'round',}))}
function pixelSvg(w,ht,vb,rects){return h('svg',{width:w,height:ht,viewBox:vb,shapeRendering:'crispEdges','aria-hidden':'true'},rects.map((r,i)=>h('rect',{key:i,x:r[0],y:r[1],width:r[2],height:r[3],fill:r[4]})))}
const _PW=()=>
pixelSvg(78,57,'1 0 15 11',[[7,2,1,2,'#7DD3FC'],[6,1,1,1,'#BAE6FD'],[8,1,1,1,'#BAE6FD'],[3,5,8,6,'#2563EB'],[2,6,10,4,'#3B82F6'],[4,5,5,2,'#60A5FA'],[3,9,7,2,'#DBEAFE'],[12,7,2,2,'#2563EB'],[13,5,2,2,'#60A5FA'],[13,9,2,1,'#1D4ED8'],[4,7,1,1,'#081226'],[5,8,1,1,'#93C5FD'],])
const _PJ=()=>
pixelSvg(42,42,'2 2 12 12',[[4,3,8,5,'#0EA5E9'],[3,5,10,4,'#38BDF8'],[5,4,4,2,'#BAE6FD'],[5,7,1,1,'#082F49'],[10,7,1,1,'#082F49'],[4,9,1,4,'#7DD3FC'],[7,9,2,5,'#38BDF8'],[11,9,1,4,'#7DD3FC'],])
const _PS=()=>
pixelSvg(36,46,'3 1 10 13',[[7,2,2,2,'#A5B4FC'],[5,4,6,3,'#6366F1'],[4,7,8,3,'#4F46E5'],[6,5,2,2,'#E0E7FF'],[5,10,6,2,'#4338CA'],[7,12,2,2,'#312E81'],[6,8,1,1,'#FFFFFF'],[9,8,1,1,'#FFFFFF'],])
function _SR(props){return d('dss-row',h('span',{className:'dss-row-label'},props.label),h('button',{type:'button',role:'switch','aria-checked':String(Boolean(props.checked)),className:'dss-switch','data-on':String(Boolean(props.checked)),onClick:()=>props.onChange(!props.checked),},h('span',{className:'dss-switch-knob'})))}
function _SL(props){return d('dss-slider-row',d('dss-slider-head',h('span',null,props.label),h('span',null,props.display)),h('input',{type:'range',className:'dss-range',min:props.min,max:props.max,step:props.step,value:props.value,onChange:(e)=>props.onChange(Number(e.target.value)),}))}
function _SG(props){return d('dss-seg',props.options.map((opt)=>
h('button',{key:opt.id,type:'button',className:'dss-seg-btn','data-active':String(props.value===opt.id),onClick:()=>props.onChange(opt.id),},opt.label)))}
function _TG(props){const lang=props.lang
return d('dss-theme-grid',THEMES.map((theme)=>
h('button',{key:theme.id,type:'button',className:'dss-theme-card','data-active':String(props.prefs.theme===theme.id),onClick:()=>props.setPrefs({theme:theme.id,colorMode:theme.tone,enabled:true}),},h('span',{className:'dss-swatch-orb',style:{background:'linear-gradient(135deg,'+theme.dark.surface2+' 0%,'+theme.dark.accentFill+' 58%,'+theme.light.canvas+' 100%)'},}),h('span',{className:'dss-theme-name'},theme.label[lang]||theme.label.zh))))}
function _AR(props){const lang=props.lang
return d('dss-accent-row',ACCENTS.map((acc)=>
h('button',{key:acc.id,type:'button',className:'dss-accent-chip','data-active':String(props.prefs.accent===acc.id),onClick:()=>props.setPrefs({accent:acc.id}),},h('span',{className:'dss-dot',style:{background:acc.swatch}}),h('span',null,acc.label[lang]||acc.label.zh))))}
function _WS(props){const t=props.t
const prefs=props.prefs
const setPrefs=props.setPrefs
const mediaInfo=useMediaInfo()
const fileInputRef=useRef(null)
const[mediaMsg,setMediaMsg]=useState('')
const wpOptions=[{id:'none',label:t('wpNone')},{id:'liquid-sapphire',label:t('wpLiquid')},{id:'matrix-mist',label:t('wpMatrix')},{id:'aurora',label:t('wpAurora')},{id:'starfield',label:t('wpStarfield')},{id:'frost-caustic',label:t('wpFrost')},{id:'custom',label:t('wpCustom')},]
const onFileChange=(event)=>{const file=event&&event.target&&event.target.files&&event.target.files[0]
if(!file)return
media
.saveFile(file)
.then(()=>{setMediaMsg('')
setPrefs({wallpaper:'custom',enabled:true})})
.catch(()=>setMediaMsg(t('mediaError')))}
const onClearMedia=()=>{media.clear().then(()=>{if(prefs.wallpaper==='custom')setPrefs({wallpaper:'liquid-sapphire'})})}
return d('dss-group',gt(t('sectionWallpaper')),h(_SG,{options:wpOptions,value:prefs.wallpaper,onChange:(id)=>setPrefs({wallpaper:id})}),prefs.wallpaper==='custom'
?d('dss-btn-row',h('input',{ref:fileInputRef,type:'file',accept:'image/*,video/mp4,video/webm',className:'dss-file-input',onChange:onFileChange}),b('dss-btn dss-btn-primary',()=>fileInputRef.current&&fileInputRef.current.click(),t('uploadMedia')),mediaInfo.hasMedia?b('dss-btn',onClearMedia,t('clearMedia')):null)
:null,prefs.wallpaper==='custom'
?d('dss-notice',mediaMsg||(mediaInfo.hasMedia?t('mediaLoaded')+' · '+mediaInfo.name:t('mediaEmpty')+' — '+t('mediaHint')))
:null,prefs.wallpaper!=='none'
?d('dss-slider-row',h(_SL,{label:t('labelScrim'),display:Math.round(prefs.wallpaperScrim*100)+'%',min:0.15,max:0.95,step:0.01,value:prefs.wallpaperScrim,onChange:(v)=>setPrefs({wallpaperScrim:v})}),prefs.wallpaper==='custom'
?h(_SL,{label:t('labelBlur'),display:Math.round(prefs.wallpaperBlur)+'px',min:0,max:36,step:1,value:prefs.wallpaperBlur,onChange:(v)=>setPrefs({wallpaperBlur:v})})
:null,prefs.wallpaper==='custom'
?h(_SL,{label:t('labelBrightness'),display:Math.round(prefs.wallpaperBrightness*100)+'%',min:0.35,max:1.25,step:0.01,value:prefs.wallpaperBrightness,onChange:(v)=>setPrefs({wallpaperBrightness:v})})
:null)
:null)}
function _HD(props){const prefs=props.prefs
const setPrefs=props.setPrefs
const geo=props.geo
const lang=props.lang
const t=props.t
const[tab,setTab]=useState('overview')
if(!prefs.enabled||!prefs.dashboard||!geo||!geo.isEmptyHome)return null
const stats=getStats()
const theme=findTheme(prefs.theme)||THEMES[0]
const themeLabel=theme.label[lang]||theme.label.zh
const wrapStyle={left:geo.centerX+'px',bottom:geo.dashBottom+'px',}
if(prefs.dashboardCollapsed){const cr=geo.centerRect
const miniStyle={left:(cr?cr.x+16:16)+'px',top:Math.max(51,cr?cr.y+11:51)+'px',}
return h('div',{className:'dss-ui dss-dash-mini-wrap',style:miniStyle},b('dss-dash-mini',()=>setPrefs({dashboardCollapsed:false}),h(_GI,{size:14}),h('span',null,t('dashExpand'))))}
return h('div',{className:'dss-ui dss-dash-wrap',style:wrapStyle},h('div',{className:'dss-dash',style:geo.dashMaxHeight?{maxHeight:geo.dashMaxHeight+'px'}:null},d('dss-dash-top',d('dss-dash-pills',[{id:'overview',label:t('dashTabOverview')},{id:'workspaces',label:t('dashTabWorkspaces')},{id:'shortcuts',label:t('dashTabShortcuts')},].map((item)=>
h('button',{key:item.id,type:'button',className:'dss-dash-pill','data-active':String(tab===item.id),onClick:()=>setTab(item.id)},item.label))),d('dss-dash-right',h('span',{className:'dss-tech-badge'},h('span',{className:'dss-live-dot'}),'SAPPHIRE · OPTICS'),h('button',{type:'button',className:'dss-icon-btn',title:t('dashCollapse'),'aria-label':t('dashCollapse'),onClick:()=>setPrefs({dashboardCollapsed:true})},'−'))),tab==='overview'
?d(null,d('dss-dash-grid',[[t('dashSessions'),stats.sessions,t('dashSubLocal')],[t('dashWorkspaces'),stats.workspaces,t('dashSubLocal')],[t('dashActiveDays'),stats.activeDays,t('dashSubReady')],[t('dashRecent7d'),stats.recent7d],[t('dashRecent30d'),stats.recent30d],[t('dashCurrentTheme'),themeLabel,'v'+VERSION,1],].map((it,i)=>
h('div',{key:i,className:'dss-stat'},d('dss-stat-label',it[0]),d(it[3]?'dss-stat-val-sm':'dss-stat-val',String(it[1])),it[2]?d('dss-stat-sub',it[2]):null))),d('dss-heat-head',h('span',null,t('dashHeatmapTitle')),h('span',{className:'dss-heat-legend'},h('span',null,t('dashHeatmapLow')),[0,1,2,3,4].map((lv)=>h('span',{key:lv,className:'dss-heat-cell dss-heat-swatch','data-lv':String(lv)})),h('span',null,t('dashHeatmapHigh')))),d('dss-heat-grid',stats.heatmap.map((cell)=>
h('div',{key:cell.date,className:'dss-heat-cell','data-lv':String(cell.level),title:cell.date+' · '+cell.count,}))))
:null,tab==='workspaces'
?stats.workspaceNames.length>0
?d('dss-ws-list',stats.workspaceNames.map((name)=>h('div',{key:name,className:'dss-ws-item',title:name},name)))
:d('dss-notice',t('dashNoWorkspaces'))
:null,tab==='shortcuts'
?d('dss-key-list',[[t('dashShortcutStudio'),'Alt + Shift + S'],[t('dashShortcutNew'),'Ctrl + N'],[t('dashShortcutRestore'),t('tabSystem')],].map((r,i)=>h('div',{key:i,className:'dss-key-row'},h('span',null,r[0]),h('kbd',null,r[1]))))
:null))}
function _OO(props){const prefs=props.prefs
const geo=props.geo
if(!prefs.enabled||!prefs.ornaments||!geo)return null
const cr=geo.centerRect
const showWings=geo.hasComposer&&geo.wingSpaceLeft>=56&&geo.wingSpaceRight>=56
const showCrown=geo.hasComposer&&!geo.isEmptyHome&&geo.composerTop>=110
const showRails=Boolean(geo.hasComposer&&cr&&cr.w>=780&&geo.wingSpaceLeft>=78&&geo.wingSpaceRight>=78&&geo.composerTop>=260)
const showCorners=Boolean(cr&&cr.w>480&&cr.h>420)
const wingY=Math.max(cr?cr.y+52:52,geo.composerTop-108)
const railY=cr?Math.max(cr.y+88,Math.min(geo.composerTop-306,cr.y+132)):108
const focused=String(Boolean(geo.composerFocused))
const OH='var(--o-hi)'
const O1='var(--o-c1)'
const O2='var(--o-c2)'
const O3='var(--o-c3)'
const st=(o,a,c)=>h('stop',{offset:o,stopColor:c||'currentColor',stopOpacity:a})
const lg=(id,x1,y1,x2,y2,stops)=>
h('linearGradient',{id,x1,y1,x2,y2},stops.map((s,i)=>h('stop',{key:i,offset:s[0],stopOpacity:s[1],stopColor:s[2]})))
const pg=(points,fo,sw,so,fc)=>
h('polygon',{points,fill:fc||O1,fillOpacity:fo,stroke:OH,strokeWidth:sw,strokeOpacity:so})
const dot=(cx,cy,r,fo,fc,cls,k)=>h('circle',{key:k,cx,cy,r,fill:fc||OH,fillOpacity:fo,className:cls})
const pt=(dStr,stroke,sw,cls,extra)=>h('path',Object.assign({d:dStr,stroke,strokeWidth:sw,strokeLinecap:'round',className:cls},extra))
const veil=(dStr,fill,fo)=>h('path',{d:dStr,fill,fillOpacity:fo||'1'})
const star=(cx,cy,r,fo,cls)=>
h('path',{d:'M'+cx+' '+(cy-r)+' Q'+cx+' '+cy+' '+(cx+r)+' '+cy+' Q'+cx+' '+cy+' '+cx+' '+(cy+r)+' Q'+cx+' '+cy+' '+(cx-r)+' '+cy+' Q'+cx+' '+cy+' '+cx+' '+(cy-r)+'Z',fill:OH,fillOpacity:fo,stroke:O1,strokeWidth:r>6?'0.45':'0.3',strokeOpacity:'0.55',className:cls,})
const _rW=(flip)=>{const sfx=flip?'r':'l'
const gUp='dss-wu-'+sfx
const gOut='dss-wo-'+sfx
const gVeil='dss-wv-'+sfx
const gHalo='dss-wh-'+sfx
const uUp='url(#'+gUp+')'
const uOut='url(#'+gOut+')'
const uVeil='url(#'+gVeil+')'
const mainArc='M110 122 C100 94 78 78 70 50 C63 29 73 12 88 3'
const outArc='M108 142 C84 143 60 138 36 127 C22 121 12 115 4 109'
const dust=[[34,50,1.5,0.82,OH,'dss-star-twinkle-2'],[76,21,1.25,0.68,O1],[16,114,1.2,0.62,OH],[56,78,1,0.52,O3,'dss-star-twinkle'],[92,175,1.1,0.55,O1],[42,165,0.9,0.48,O3],[20,27,0.95,0.54,OH],]
return h('svg',{width:120,height:224,viewBox:'0 0 120 224',fill:'none',style:flip?{transform:'scaleX(-1)'}:null,'aria-hidden':'true'},h('defs',null,lg(gUp,'0.92','0.86','0.18','0.04',[['0%','0.96',OH],['26%','0.86',O1],['58%','0.58',O2],['84%','0.24',O3],['100%','0',O3]]),lg(gOut,'1','0.52','0.02','0.44',[['0%','0.9',OH],['32%','0.72',O1],['68%','0.32',O3],['100%','0',O3]]),lg(gVeil,'0.95','0.72','0.14','0.08',[['0%','0.22',O1],['46%','0.11',O2],['100%','0',O3]]),h('radialGradient',{id:gHalo,cx:'0.5',cy:'0.5',r:'0.5'},st('0%','0.78',OH),st('36%','0.38',O1),st('74%','0.11',O3),st('100%','0',O3))),veil('M110 122 C100 94 78 78 70 50 C64 31 74 14 88 4 C71 23 59 45 61 68 C64 90 85 106 110 122Z',uVeil,'0.95'),veil('M108 142 C84 143 60 138 36 127 C22 121 12 115 4 109 C25 126 50 139 76 147 C90 151 101 148 108 142Z',uVeil,'0.82'),veil('M93 93 C70 86 50 72 34 50 C23 36 18 24 12 14 C27 36 42 57 60 75 C72 87 83 92 93 93Z',uVeil,'0.68'),pt('M116 104 C110 112 108 126 108 150 C108 172 110 185 116 196',uUp,'1.2'),pt(mainArc,uUp,'1.18'),pt('M106 119 C94 94 72 79 64 52 C57 32 66 15 80 6',uUp,'0.52',null,{strokeOpacity:'0.74'}),pt('M93 93 C70 86 50 72 34 50 C23 36 18 24 12 14',uUp,'0.9'),pt(outArc,uOut,'0.95'),pt('M72 140 C54 150 38 164 25 182 M109 168 C94 176 79 189 66 208',uOut,'0.76'),pt('M110 106.5 A15.5 15.5 0 0 0 110 137.5',O1,'0.68',null,{strokeDasharray:'3 3.5',strokeOpacity:'0.72'}),pt(mainArc,OH,'1.5','dss-filigree-pulse'),pt(outArc,O1,'1.25','dss-filigree-pulse dss-pulse-2'),dot('110','122','14','0.88','url(#'+gHalo+')'),pg('110,113.5 115.6,122 110,130.5 104.4,122','0.26','1.1','0.94'),pg('110,117.2 113,122 110,126.8 107,122','0.46','0.7','0.98',OH),star(110,122,8.6,'0.96','dss-star-twinkle'),pg('70,45.5 73.4,50 70,54.5 66.6,50','0.2','0.82','0.8'),star(70,50,5.2,'0.88','dss-star-twinkle-2'),pg('36,123.6 39,127 36,130.4 33,127','0.18','0.76','0.7'),dust.map((p,i)=>dot(p[0],p[1],p[2],p[3],p[4],p[5],i)))}
const _rC=()=>{const topArc='M4 23 C28 10 66 11 122 15 C168 18 206 16 236 14'
return h('svg',{width:240,height:28,viewBox:'0 0 240 28',fill:'none','aria-hidden':'true'},h('defs',null,lg('dss-gc-fade','0','0','1','0',[['0%','0.94',OH],['26%','0.8',O1],['62%','0.4',O2],['88%','0.16',O3],['100%','0',O3]]),lg('dss-gc-v','0','0','1','0',[['0%','0.2',O1],['55%','0.08',O2],['100%','0',O3]])),veil('M4 23 C28 10 66 11 122 15 C168 18 206 16 236 14 C194 20 144 22 92 20 C54 19 26 21 4 23Z','url(#dss-gc-v)','0.9'),pt(topArc,'url(#dss-gc-fade)','1.12'),pt(topArc,OH,'1.4','dss-filigree-pulse'),pt('M18 23 C54 18 96 6 154 11 C188 14 214 16 234 16','url(#dss-gc-fade)','0.78'),pg('30,11 35,15.5 30,20 25,15.5','0.28','0.95','0.92'),star(30,15.5,6.2,'0.92','dss-star-twinkle'),pg('96,9 99,12 96,15 93,12','0.2','0.75','0.72'),dot('154','11','1.25','0.62',O1,'dss-star-twinkle-2'),dot('198','15','0.95','0.46',O3))}
const _rR=(flip)=>{const sfx=flip?'r':'l'
const gid='dss-gr-'+sfx
const gvl='dss-gv-'+sfx
const gUrl='url(#'+gid+')'
return h('svg',{width:96,height:276,viewBox:'0 0 96 276',fill:'none',style:flip?{transform:'scaleX(-1)'}:null,'aria-hidden':'true'},h('defs',null,lg(gid,'0','0','0','1',[['0%','0',O3],['24%','0.52',O1],['54%','0.72',OH],['78%','0.46',O2],['100%','0',O3]]),lg(gvl,'0','0','0','1',[['0%','0',O3],['48%','0.16',O1],['100%','0',O3]])),veil('M20 10 C38 58 14 108 32 160 C44 198 64 232 84 266 C56 226 32 188 22 146 C14 108 26 60 20 10Z','url(#'+gvl+')','0.88'),pt('M20 10 C38 58 14 108 32 160 C44 198 64 232 84 266',gUrl,'1.05'),pt('M32 24 C17 78 46 126 28 184 C20 212 24 238 34 264',gUrl,'0.78'),pt('M28 140 C48 146 66 161 82 182',gUrl,'0.74'),pg('29,134 33.4,140.5 29,147 24.6,140.5','0.24','0.88','0.82'),star(29,140.5,5.8,'0.88','dss-star-twinkle-2'),dot('58','160','1.2','0.62',O1),dot('24','70','1.1','0.56',OH,'dss-star-twinkle'),dot('44','214','1','0.48',O3))}
const _rK=(deg)=>
h('svg',{width:22,height:22,viewBox:'0 0 22 22',fill:'none',style:deg?{transform:'rotate('+deg+'deg)'}:null,'aria-hidden':'true'},pt('M2 16 L2 6 Q2 2 6 2 L16 2','currentColor','1'),dot('6','6','1.2','0.55','currentColor'))
return h('div',{className:'dss-ui dss-ornament-layer'},showRails
?h('div',{className:'dss-facet-rail','data-side':'left','data-focused':focused,style:{left:cr.x+8+'px',top:railY+'px'},},_rR(false))
:null,showRails
?h('div',{className:'dss-facet-rail','data-side':'right','data-focused':focused,style:{left:cr.x+cr.w-104+'px',top:railY+'px'},},_rR(true))
:null,showCrown
?h('div',{className:'dss-crown','data-focused':focused,style:{left:geo.composerLeft+10+'px',top:geo.composerTop-24+'px'},},_rC())
:null,showWings
?h('div',{className:'dss-wing','data-side':'left','data-focused':focused,style:{left:Math.max(cr?cr.x+2:2,geo.composerLeft-118)+'px',top:wingY+'px'},},_rW(false))
:null,showWings
?h('div',{className:'dss-wing','data-side':'right','data-focused':focused,style:{left:geo.composerRight-2+'px',top:wingY+'px'},},_rW(true))
:null,showCorners&&geo.isEmptyHome&&!(prefs.dashboard&&prefs.dashboardCollapsed)
?h('div',{className:'dss-frame-corner',style:{left:cr.x+18+'px',top:cr.y+18+'px'}},_rK(0))
:null,showCorners
?h('div',{className:'dss-frame-corner',style:{left:cr.x+18+'px',top:cr.y+cr.h-40+'px'}},_rK(-90))
:null,showCorners
?h('div',{className:'dss-frame-corner',style:{left:cr.x+cr.w-40+'px',top:cr.y+52+'px'}},_rK(90))
:null)}
function _PC(props){const prefs=props.prefs
const geo=props.geo
const lang=props.lang||'zh'
const _bR=useRef([null,null,null])
const _yR=useRef([null,null,null])
const _tR=useRef([null,null,null])
const _vR=useRef([null,null])
const _rH=useRef(null)
const _stR=useRef(null)
const _bN=useRef({w:680,railMin:220,railMax:580,dragMinX:6,dragMaxX:580,dragMinY:-160,dragMaxY:4,animated:true,bridged:false})
const _drR=useRef(null)
const _PCL={idle:'待机呼吸休闲',walk:'开心小跑',drag:'被鼠标拖拽悬空反馈',tap1:'点击回应-开心跃动',tap2:'点击回应-元气挥手',nap:'原地小憩沉眠',}
const _pRt=(()=>{try{if(typeof document==='undefined'||!document.baseURI)return''
const u=new URL(document.baseURI)
const m=u.pathname.match(/^(.*)\/[^/]*$/)
const pfx=m&&m[1]&&m[1]!=='/'?m[1]:''
return pfx+'/dsh-pet-7340/thumb/main/'
}catch(err){return''}
})()
const _cBr=Boolean(_pRt&&typeof window!=='undefined'&&window.location&&/^(https?|dsh-app|file):/.test(window.location.protocol||''))
const[bridge,setBridge]=useState(_cBr?'probing':'fallback')
const[_hCl,_sHCl]=useState('idle')
const[_fS,_sFS]=useState(0)
const[_sC,_sSC]=useState(['idle',''])
const _hC=useRef('idle')
const _fR=useRef(0)
const _tL=useRef(0)
const _sHC=(next)=>{if(_hC.current===next)return
_hC.current=next
_sHCl(next)}
useEffect(()=>{if(bridge==='fallback')return
const curFront=_fR.current
if(_sC[curFront]===_hCl)return
const back=curFront===0?1:0
_sSC((prev)=>(back===0?[_hCl,prev[1]]:[prev[0],_hCl]))
},[_hCl,bridge])
const _hLn=lang==='en'?['Sapphire Ready ✦','Let us explore~','Hey, not the tail!']:['蓝宝石算力就绪 ✦','今天也要一起探索哦~','尾巴别乱摸啦!']
const sprites=[{id:'whale',role:'hero',comp:_PW,msg:_hLn[0],grab:lang==='en'?'Whoa~ put me down!':'呀、别拎着晃啦~',spd:38,g:980,bnc:0.42,bobA:1.5,bobF:2.1,hopW:0,w:100,floatY:0},{id:'jelly',role:'pet',comp:_PJ,msg:'Crystal Jelly 💎',grab:lang==='en'?'Floaty~':'轻点飘呀~',spd:46,g:620,bnc:0.56,bobA:3.4,bobF:2.1,hopW:0,w:46,floatY:-18,ox:-54},{id:'shard',role:'pet',comp:_PS,msg:'Star Shard ✦',grab:lang==='en'?'Sparkle!':'飞高高 ✦',spd:52,g:1180,bnc:0.52,bobA:2.0,bobF:3.1,hopW:4.5,w:40,floatY:0,ox:58},]
const active=Boolean(prefs.enabled&&prefs.companions&&geo&&geo.hasComposer)
const cw=Math.max(240,(geo&&geo.composerWidth)||680)
const railMax=Math.max(80,cw-112)
const railMin=geo&&geo.isEmptyHome?Math.max(18,Math.min(railMax-120,Math.round(cw*0.48))):Math.max(18,Math.min(railMax-160,224))
_bN.current={w:cw,railMin,railMax,dragMinX:6,dragMaxX:Math.max(80,cw-60),dragMinY:-Math.min(180,Math.max(68,((geo&&geo.composerTop)||400)-140)),dragMaxY:4,animated:prefs.motion!=='off',bridged:bridge==='ready',}
const _shT=(idx,text,dur)=>{const p=_stR.current&&_stR.current[idx]
if(!p)return
p.tip=text
p.tipUntil=Date.now()+(dur||1500)
const el=_tR.current[idx]
if(el){el.textContent=text
el.style.display=text?'block':'none'}}
const _sRP=(x,w)=>{const host=_rH.current
if(!host||typeof document==='undefined'||!document.createElement)return
const ring=document.createElement('span')
ring.className='dss-pet-ripple'
ring.style.left=Math.round(x+(w||50)*0.5)+'px'
host.appendChild(ring)
setTimeout(()=>{if(ring.parentNode)ring.parentNode.removeChild(ring)
},600)}
const _aTF=(idx,p,nowSec,bridged)=>{const btnEl=_bR.current[idx]
const bodyEl=_yR.current[idx]
if(!btnEl||!bodyEl)return
const sp=sprites[idx]
let bobY=sp.floatY||0
if(p.worry)bobY-=Math.abs(Math.sin(nowSec*12+idx*1.3))*10
else if(p.mode==='idle')bobY+=Math.sin(nowSec*sp.bobF+idx*2.1)*(idx===0&&bridged?0.6:sp.bobA)
else if(p.mode==='walk')bobY+=sp.hopW?-Math.abs(Math.sin(nowSec*9.5+idx))*sp.hopW:Math.sin(nowSec*6.5+idx)*(idx===0&&bridged?0.8:1.5)
btnEl.style.transform='translate3d('+p.x.toFixed(1)+'px,'+(p.y+bobY).toFixed(1)+'px,0)'
btnEl.setAttribute('data-dragging',p.mode==='drag'?'true':'false')
const sc=p.mode==='drag'?1.08:1
bodyEl.style.transform='scaleX('+p.facing+') rotate('+p.tilt.toFixed(1)+'deg) scale('+(p.sx*sc).toFixed(3)+','+(p.sy*sc).toFixed(3)+')'}
useEffect(()=>{if(!active)return undefined
const b0=_bN.current
if(!_stR.current){const hx=Math.max(b0.railMin,b0.railMax-64)
const mkP=(x,wait)=>({x,y:0,vx:0,vy:0,sx:1,sy:1,tilt:0,facing:1,mode:'idle',targetX:x,wait:wait||0,idleSec:0,worry:false,worryCd:0,tip:'',tipUntil:0})
_stR.current=[mkP(hx,3.4),mkP(Math.max(b0.dragMinX,hx-54)),mkP(Math.min(b0.dragMaxX,hx+58))]}
let rafId=0
let lastTs=0
let stopped=false
const step=(ts)=>{if(stopped)return
if(typeof document!=='undefined'&&document.hidden){lastTs=0
rafId=0
return}
const dt=lastTs?Math.min(0.05,Math.max(0.004,(ts-lastTs)/1000)):0.016
lastTs=ts
const nowSec=ts*0.001
const nowMs=Date.now()
const b=_bN.current
const list=_stR.current
const hero=list[0]
const heroDragged=hero.mode==='drag'
for(let i=0;i<list.length;i++){const p=list[i]
const sp=sprites[i]
const maxX=i===0?b.railMax:b.dragMaxX
p.sx+=(1-p.sx)*Math.min(1,dt*14)
p.sy+=(1-p.sy)*Math.min(1,dt*14)
if(p.mode!=='drag')p.tilt+=(0-p.tilt)*Math.min(1,dt*10)
if(p.worryCd>0)p.worryCd-=dt
if(p.tip&&nowMs>p.tipUntil){p.tip=''
const el=_tR.current[i]
if(el)el.style.display='none'}
p.worry=false
if(p.mode==='drag'){p.x=clamp(p.x,b.dragMinX,maxX)
p.y=clamp(p.y,b.dragMinY,b.dragMaxY)
if(i===0)_sHC('drag')
}else if(p.mode==='fall'){p.vy+=sp.g*dt
p.x+=p.vx*dt
p.y+=p.vy*dt
if(p.x<b.dragMinX){p.x=b.dragMinX
p.vx=Math.abs(p.vx)*0.52
}else if(p.x>maxX){p.x=maxX
p.vx=-Math.abs(p.vx)*0.52}
if(p.y>=0){p.y=0
if(Math.abs(p.vy)>68){p.sx=1.22
p.sy=0.78
_sRP(p.x,sp.w)
p.vy=-p.vy*sp.bnc
p.vx*=0.64
}else{p.vy=0
p.vx=0
p.sx=1.1
p.sy=0.9
if(i===0&&(p.x<b.railMin||p.x>b.railMax)){p.mode='walk'
p.targetX=clamp(p.x,b.railMin+8,b.railMax-8)
}else{p.mode='idle'
p.wait=3.2+Math.random()*3.5
if(i===0&&nowMs>_tL.current)_sHC('idle')}
if(i===0){for(let k=1;k<list.length;k++){if(list[k].mode!=='drag'&&list[k].mode!=='fall'){list[k].mode='fall'
list[k].vy=-125
list[k].vx=0}}}}}
}else if(b.animated){if(i===0){if(p.mode==='walk'){const dx=p.targetX-p.x
const dist=Math.abs(dx)
if(dist<=1.5){p.x=p.targetX
p.mode='idle'
p.wait=4.6+Math.random()*4.2
p.idleSec=0
if(nowMs>_tL.current)_sHC('idle')
}else{const dir=dx>0?1:-1
p.facing=dir
p.x=clamp(p.x+dir*Math.min(dist,sp.spd*dt),b.dragMinX,b.railMax)
if(nowMs>_tL.current)_sHC('walk')}
}else{p.x=clamp(p.x,b.railMin,b.railMax)
p.wait-=dt
p.idleSec+=dt
if(nowMs>_tL.current){if(p.idleSec>13&&_hC.current==='idle')_sHC('nap')
else if(p.idleSec<=13&&_hC.current!=='idle')_sHC('idle')}
if(p.wait<=0&&nowMs>_tL.current){const span=Math.max(24,b.railMax-b.railMin)
const tx=b.railMin+Math.random()*span
p.targetX=Math.abs(tx-p.x)<42?clamp(p.x+(p.x>b.railMin+span*0.5?-68:68),b.railMin,b.railMax):tx
p.mode='walk'
p.idleSec=0}}
}else{const anchorX=clamp(hero.x+sp.ox*hero.facing,b.dragMinX,b.dragMaxX)
const dx=anchorX-p.x
const dist=Math.abs(dx)
if(heroDragged){p.worry=true
p.mode='idle'
p.facing=hero.x>=p.x?1:-1
if(p.worryCd<=0){p.worryCd=2.6
_shT(i,i===1?'!?':'✦!',1100)}
}else if(dist>8){const dir=dx>0?1:-1
p.facing=dir
p.mode='walk'
p.x=clamp(p.x+dir*Math.min(dist,sp.spd*(dist>90?1.75:1)*dt),b.dragMinX,b.dragMaxX)
}else{p.mode='idle'
p.facing=hero.facing}}
}else{p.x=clamp(p.x,b.dragMinX,maxX)
p.y=0}
_aTF(i,p,nowSec,b.bridged)}
if(typeof requestAnimationFrame==='function')rafId=requestAnimationFrame(step)}
const onVis=()=>{if(!stopped&&typeof document!=='undefined'&&!document.hidden&&!rafId&&typeof requestAnimationFrame==='function'){lastTs=0
rafId=requestAnimationFrame(step)}}
if(typeof requestAnimationFrame==='function')rafId=requestAnimationFrame(step)
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('visibilitychange',onVis)
return()=>{stopped=true
if(rafId&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(rafId)
if(typeof document!=='undefined'&&document.removeEventListener)document.removeEventListener('visibilitychange',onVis)}
},[active])
if(!active)return null
const _pD=(idx,e)=>{if(e&&e.button!==undefined&&e.button!==0)return
const p=_stR.current&&_stR.current[idx]
if(!p)return
if(e&&e.preventDefault)e.preventDefault()
if(e&&e.currentTarget&&isFn(e.currentTarget.setPointerCapture)&&e.pointerId!==undefined){try{e.currentTarget.setPointerCapture(e.pointerId)
}catch{}}
_drR.current={idx,pid:e.pointerId,startClientX:e.clientX,startClientY:e.clientY,startX:p.x,startY:p.y,lastClientX:e.clientX,lastTs:Date.now(),vx:0,moved:false}
p.mode='drag'
p.vx=0
p.vy=0
p.sx=0.94
p.sy=1.08
if(idx===0){_tL.current=0
_sHC('drag')}
_shT(idx,sprites[idx].grab,1300)}
const _pM=(idx,e)=>{const d0=_drR.current
if(!d0||d0.idx!==idx)return
const p=_stR.current&&_stR.current[idx]
if(!p)return
const b=_bN.current
const dx=e.clientX-d0.startClientX
const dy=e.clientY-d0.startClientY
if(Math.abs(dx)>4||Math.abs(dy)>4)d0.moved=true
const now=Date.now()
const dt=Math.max(8,now-d0.lastTs)/1000
const instVx=(e.clientX-d0.lastClientX)/dt
d0.vx=d0.vx*0.55+instVx*0.45
d0.lastClientX=e.clientX
d0.lastTs=now
p.x=clamp(d0.startX+dx,b.dragMinX,idx===0?b.railMax:b.dragMaxX)
p.y=clamp(d0.startY+dy,b.dragMinY,b.dragMaxY)
if(Math.abs(instVx)>25)p.facing=instVx>0?1:-1
p.tilt=clamp(d0.vx*0.032,-16,16)}
const _pU=(idx,e)=>{const d0=_drR.current
if(!d0||d0.idx!==idx)return
_drR.current=null
if(e&&e.currentTarget&&isFn(e.currentTarget.releasePointerCapture)&&e.pointerId!==undefined){try{e.currentTarget.releasePointerCapture(e.pointerId)
}catch{}}
const p=_stR.current&&_stR.current[idx]
if(!p)return
if(!d0.moved){if(idx===0&&bridge==='ready'){p.mode='idle'
p.y=0
p.sx=1.08
p.sy=0.92
_tL.current=Date.now()+2600
_sHC(Math.random()<0.5?'tap1':'tap2')
_shT(0,_hLn[Math.floor(Math.random()*_hLn.length)],1800)
}else{p.mode='fall'
p.vx=0
p.vy=-205
p.sx=0.86
p.sy=1.18
_shT(idx,sprites[idx].msg,1500)}
}else{p.mode='fall'
p.vx=clamp(d0.vx*0.42,-220,220)
p.vy=20}}
const _hR=(slotIdx)=>{const vid=_vR.current[slotIdx]
if(vid&&isFn(vid.play)){try{const pr=vid.play()
if(pr&&isFn(pr.catch))pr.catch(()=>{})
}catch{}}
if(bridge==='probing')setBridge('ready')
if(_sC[slotIdx]===_hC.current){_fR.current=slotIdx
_sFS(slotIdx)}}
const _hE=(slotIdx)=>{if(bridge==='probing'&&slotIdx===0)setBridge('fallback')}
const _hN=(slotIdx)=>{if(slotIdx===_fR.current&&(_hC.current==='tap1'||_hC.current==='tap2')){_tL.current=0
_sHC('idle')}}
const _rHS=()=>{if(bridge==='fallback')return h(_PW,null)
const isOnce=(c)=>c==='tap1'||c==='tap2'
return h('span',{className:'dss-hero-stage'},bridge==='probing'?h(_PW,null):null,[0,1].map((slotIdx)=>{const clipKey=_sC[slotIdx]
const clipName=clipKey&&_PCL[clipKey]
if(!clipName)return null
return h('video',{key:slotIdx,ref:(el)=>{_vR.current[slotIdx]=el},className:'dss-hero-vid',src:_pRt+encodeURIComponent(clipName)+'.webm',muted:true,autoPlay:true,playsInline:true,loop:!isOnce(clipKey),style:{opacity:bridge==='ready'&&_fS===slotIdx?1:0},onLoadedData:()=>_hR(slotIdx),onEnded:()=>_hN(slotIdx),onError:()=>_hE(slotIdx),})}))}
const _iHX=Math.max(railMin,railMax-64)
const initX=[_iHX,Math.max(6,_iHX-54),Math.min(cw-60,_iHX+58)]
return h('div',{className:'dss-ui dss-companions',style:{left:geo.composerLeft+'px',top:geo.companionsTop+'px',width:cw+'px'},},h('div',{ref:_rH,style:{position:'absolute',inset:0,pointerEvents:'none'}}),sprites.map((item,idx)=>
h('button',{key:item.id,ref:(el)=>{_bR.current[idx]=el},type:'button',className:'dss-sprite-btn','data-pet':item.id,'data-role':item.role,'data-bridge':idx===0&&bridge==='ready'?'dsh-pet':'native','data-dragging':'false','aria-label':item.msg,style:{transform:'translate3d('+initX[idx]+'px,0px,0)'},onPointerDown:(e)=>_pD(idx,e),onPointerMove:(e)=>_pM(idx,e),onPointerUp:(e)=>_pU(idx,e),onPointerCancel:(e)=>_pU(idx,e),},h('span',{ref:(el)=>{_tR.current[idx]=el},className:'dss-sprite-tip',style:{display:'none'},}),h('span',{ref:(el)=>{_yR.current[idx]=el},className:'dss-sprite-body',},idx===0?_rHS():h(item.comp,null)))))}
function _AS(props){const{prefs,setPrefs,lang,t}=props
return d('dss-group',gt(t('sectionColorMode')),h(_SG,{options:[{id:'dark',label:t('modeDark')},{id:'light',label:t('modeLight')},{id:'system',label:t('modeSystem')}],value:prefs.colorMode,onChange:(id)=>setPrefs({colorMode:id}),}),gt(t('sectionTheme')),h(_TG,{prefs,setPrefs,lang}),gt(t('sectionAccent')),h(_AR,{prefs,setPrefs,lang}),gt(t('sectionCorners')),h(_SG,{options:[{id:'sharp',label:t('cornerSharp')},{id:'balanced',label:t('cornerBalanced')},{id:'soft',label:t('cornerSoft')}],value:prefs.corners,onChange:(id)=>setPrefs({corners:id}),}))}
function _CS(props){const{prefs,setPrefs,t,alwaysExpand}=props
const showSub=alwaysExpand||prefs.surface
return d('dss-group',gt(t('sectionCraft')),h(_SR,{label:t('toggleSurface'),checked:prefs.surface,onChange:(v)=>setPrefs({surface:v})}),showSub?h(_SR,{label:t('toggleCaustic'),checked:prefs.causticEdge,onChange:(v)=>setPrefs({causticEdge:v})}):null,showSub?h(_SR,{label:t('togglePointerGlow'),checked:prefs.pointerGlow,onChange:(v)=>setPrefs({pointerGlow:v})}):null,showSub
?h(_SL,{label:t('labelSurfaceIntensity'),display:Math.round(prefs.surfaceIntensity*100)+'%',min:0,max:1,step:0.02,value:prefs.surfaceIntensity,onChange:(v)=>setPrefs({surfaceIntensity:v}),})
:null,h(_SR,{label:t('toggleFont'),checked:prefs.font,onChange:(v)=>setPrefs({font:v})}),gt(t('sectionMotion')),h(_SG,{options:[{id:'full',label:t('motionFull')},{id:'subtle',label:t('motionSubtle')},{id:'off',label:t('motionOff')}],value:prefs.motion,onChange:(id)=>setPrefs({motion:id}),}))}
function _WG(props){const{prefs,setPrefs,t}=props
return d('dss-group',gt(t('sectionWidgets')),h(_SR,{label:t('toggleDashboard'),checked:prefs.dashboard,onChange:(v)=>setPrefs({dashboard:v,dashboardCollapsed:false})}),h(_SR,{label:t('toggleCompanions'),checked:prefs.companions,onChange:(v)=>setPrefs({companions:v})}),h(_SR,{label:t('toggleOrnaments'),checked:prefs.ornaments,onChange:(v)=>setPrefs({ornaments:v})}))}
function _SS(props){const{prefs,setPrefs,t,inlineRestore,showStorageHint}=props
const[feedback,setFeedback]=useState('')
const importRef=useRef(null)
const onExport=()=>{const json=store.exportJson()
if(typeof navigator!=='undefined'&&navigator.clipboard&&isFn(navigator.clipboard.writeText)){navigator.clipboard.writeText(json).then(()=>setFeedback(t('copiedHint')),()=>setFeedback(t('copiedHint')))
}else{setFeedback(t('copiedHint'))}}
const onImportFile=(event)=>{const file=event&&event.target&&event.target.files&&event.target.files[0]
if(!file||!isFn(file.text))return
file.text().then((text)=>setFeedback(store.importJson(text)?t('importedHint'):t('importError')),()=>setFeedback(t('importError')))}
const restoreBtn=prefs.enabled?b('dss-btn dss-btn-danger',()=>setPrefs({enabled:false}),t('restoreOfficial')):null
return d('dss-group',gt(t('sectionSystem')),d('dss-btn-row',b('dss-btn',onExport,t('exportConfig')),h('input',{ref:importRef,type:'file',accept:'application/json,.json',className:'dss-file-input',onChange:onImportFile}),b('dss-btn',()=>importRef.current&&importRef.current.click(),t('importConfig')),b('dss-btn',()=>store.reset(),t('resetDefaults')),inlineRestore?restoreBtn:null),!inlineRestore?restoreBtn:null,feedback?d('dss-notice',feedback):null,showStorageHint&&store.channel()==='localStorage'?d('dss-notice',t('statusStorageLocal')):null)}
function StudioOverlay(){const[prefs,setPrefs]=usePrefs()
const[tab,setTab]=useState('appearance')
const[geo,setGeo]=useState(()=>getComposerGeo())
const lang=getLang()
const t=_cTR(lang)
const diag=getDiagnostics()
useEffect(()=>{const update=()=>{const next=getComposerGeo()
setGeo((prev)=>
prev.hasComposer===next.hasComposer&&prev.isEmptyHome===next.isEmptyHome&&prev.centerX===next.centerX&&prev.dashBottom===next.dashBottom&&prev.dashMaxHeight===next.dashMaxHeight&&prev.composerLeft===next.composerLeft&&prev.composerWidth===next.composerWidth&&prev.composerTop===next.composerTop&&prev.composerFocused===next.composerFocused&&prev.companionsLeft===next.companionsLeft&&prev.companionsTop===next.companionsTop
?prev
:next)}
update()
const timer=setInterval(update,500)
const win=typeof window!=='undefined'?window:null
if(win&&isFn(win.addEventListener))win.addEventListener('resize',update)
return()=>{clearInterval(timer)
if(win&&isFn(win.removeEventListener))win.removeEventListener('resize',update)}
},[prefs.enabled,prefs.dashboard,prefs.dashboardCollapsed])
const tabs=[{id:'appearance',label:t('tabAppearance')},{id:'craft',label:t('tabCraft')},{id:'ambient',label:t('tabAmbient')},{id:'widgets',label:t('tabWidgets')},{id:'system',label:t('tabSystem')},]
return d(null,h(_OO,{prefs,geo}),h(_HD,{prefs,setPrefs,geo,lang,t}),h(_PC,{prefs,geo,lang}),prefs.dockVisible
?d('dss-ui',h('button',{type:'button',className:'dss-launcher','data-enabled':String(Boolean(prefs.enabled)),title:t('dockTooltip'),'aria-label':t('dockTooltip'),onClick:()=>setPrefs({dockOpen:!prefs.dockOpen}),},h(_GI,{size:16})),prefs.dockOpen
?h('div',{className:'dss-drawer',role:'region','aria-label':t('pluginTitle')},d('dss-head',d('dss-brand',h(_GI,{size:17}),d(null,d('dss-brand-title',t('pluginTitle')),d('dss-brand-sub','v'+VERSION+' · '+t('shortcutHint')))),h('button',{type:'button',className:'dss-icon-btn',title:t('dockClose'),'aria-label':t('dockClose'),onClick:()=>setPrefs({dockOpen:false})},'×')),diag&&diag.conflict&&diag.conflict.conflict
?h('div',{className:'dss-notice dss-warn',style:{marginBottom:'8px'}},t('statusConflict'))
:null,!prefs.enabled
?d('dss-group',d('dss-notice',t('officialModeHint')),b('dss-btn dss-btn-primary',()=>setPrefs({enabled:true}),t('reEnableSkin')))
:d(null,d('dss-tabs',tabs.map((item)=>
h('button',{key:item.id,type:'button',className:'dss-tab','data-active':String(tab===item.id),onClick:()=>setTab(item.id)},item.label))),tab==='appearance'?h(_AS,{prefs,setPrefs,lang,t}):null,tab==='craft'?h(_CS,{prefs,setPrefs,t,alwaysExpand:false}):null,tab==='ambient'?h(_WS,{prefs,setPrefs,t}):null,tab==='widgets'?h(_WG,{prefs,setPrefs,t}):null,tab==='system'?h(_SS,{prefs,setPrefs,t,inlineRestore:false,showStorageHint:false}):null))
:null)
:null)}
function SettingsSection(){const[prefs,setPrefs]=usePrefs()
const lang=getLang()
const t=_cTR(lang)
const diag=getDiagnostics()
return d('dss-ui dss-settings',diag&&diag.conflict&&diag.conflict.conflict?d('dss-notice dss-warn',t('statusConflict')):null,diag&&diag.drift&&diag.drift.drifted?d('dss-notice dss-warn',t('statusDrift')):null,d('dss-group',h(_SR,{label:t('masterEnable'),checked:prefs.enabled,onChange:(v)=>setPrefs({enabled:v})}),h(_SR,{label:t('toggleDock'),checked:prefs.dockVisible,onChange:(v)=>setPrefs({dockVisible:v})})),prefs.enabled
?d('dss-settings',h(_AS,{prefs,setPrefs,lang,t}),h(_CS,{prefs,setPrefs,t,alwaysExpand:true}),h(_WS,{prefs,setPrefs,t}),h(_WG,{prefs,setPrefs,t}))
:d('dss-group',d('dss-notice',t('officialModeHint')),b('dss-btn dss-btn-primary',()=>setPrefs({enabled:true}),t('reEnableSkin'))),h(_SS,{prefs,setPrefs,t,inlineRestore:true,showStorageHint:true}))}
return{StudioOverlay,SettingsSection}}
const warn=(m,e)=>console.warn('[dsh-sapphire-skin] '+m,e)
function createLedger(){const cleanups=[]
return{add(fn){if(typeof fn==='function')cleanups.push(fn)},run(){while(cleanups.length){const fn=cleanups.pop()
try{fn()
}catch(err){warn('cleanup failed',err)}}},}}
function _rTY(doc,el){if(!el)return 0
try{const win=(doc&&doc.defaultView)||(typeof window!=='undefined'?window:null)
if(!win||!isFn(win.getComputedStyle))return 0
const tr=win.getComputedStyle(el).transform
if(!tr||tr==='none')return 0
const m2d=tr.match(/^matrix\(([^)]+)\)$/)
if(m2d){const parts=m2d[1].split(',')
const ty=parseFloat(parts[5])
return isFinite(ty)?ty:0}
const m3d=tr.match(/^matrix3d\(([^)]+)\)$/)
if(m3d){const parts=m3d[1].split(',')
const ty=parseFloat(parts[13])
return isFinite(ty)?ty:0}
}catch{}
return 0}
function _fCB(doc,composer,compRect){if(!composer||!compRect)return null
const center=doc.querySelector?doc.querySelector('[data-dsh-center-col]'):null
let node=composer.parentElement
let candidate=composer
for(let depth=0;depth<3&&node&&node!==center&&node!==doc.body;depth++){const r=isFn(node.getBoundingClientRect)?node.getBoundingClientRect():null
if(!r||r.height>360||r.width>compRect.width+80)break
candidate=node
node=node.parentElement}
return candidate}
function _cHA(doc){let shiftedEl=null
const resetShift=()=>{if(shiftedEl&&isFn(shiftedEl.removeAttribute)){shiftedEl.removeAttribute(_HS)}
shiftedEl=null
const html=doc&&doc.documentElement
if(html){if(isFn(html.removeAttribute))html.removeAttribute(_HA)
if(html.style&&isFn(html.style.removeProperty))html.style.removeProperty('--dss-home-shift')}}
return{measure(shouldDockDashboard){const empty={hasComposer:false,isEmptyHome:false,centerX:0,dashBottom:0,dashMaxHeight:280,companionsLeft:0,companionsTop:0,}
if(!doc||!isFn(doc.querySelector)){resetShift()
return empty}
const composer=doc.querySelector('[data-composer-card]')
if(!composer||!isFn(composer.getBoundingClientRect)){resetShift()
return empty}
const win=doc.defaultView||(typeof window!=='undefined'?window:null)
const vh=(win&&win.innerHeight)||820
const r0=composer.getBoundingClientRect()
if(!r0||r0.width<120||r0.height<40){resetShift()
return empty}
const actualTy=shiftedEl?_rTY(doc,shiftedEl):0
const rawTop=r0.top-actualTy
const rawBottom=r0.bottom-actualTy
const rawSpaceBelow=vh-rawBottom
const isEmptyHome=rawTop>=200&&rawSpaceBelow>=90
const html=doc.documentElement
if(isEmptyHome&&shouldDockDashboard&&html){const desiredShift=Math.max(0,Math.min(175,Math.round(vh-96-rawBottom)))
const block=_fCB(doc,composer,r0)
if(shiftedEl&&shiftedEl!==block&&isFn(shiftedEl.removeAttribute)){shiftedEl.removeAttribute(_HS)}
if(block&&desiredShift>16){if(isFn(block.setAttribute))block.setAttribute(_HS,'1')
if(isFn(html.setAttribute))html.setAttribute(_HA,'1')
if(html.style&&isFn(html.style.setProperty)){html.style.setProperty('--dss-home-shift',desiredShift+'px')}
shiftedEl=block
}else{resetShift()}
}else{resetShift()}
const actualRect=composer.getBoundingClientRect()
const centerEl=doc.querySelector('[data-dsh-center-col]')
const cr=centerEl&&isFn(centerEl.getBoundingClientRect)?centerEl.getBoundingClientRect():null
const centerRect=cr?{x:Math.round(cr.left),y:Math.round(cr.top),w:Math.round(cr.width),h:Math.round(cr.height)}:null
const wingSpaceLeft=cr?Math.round(actualRect.left-cr.left):Math.round(actualRect.left)
const wingSpaceRight=cr?Math.round(cr.right-actualRect.right):Math.round(((win&&win.innerWidth)||1280)-actualRect.right)
let composerFocused=false
try{const ae=doc.activeElement
if(ae&&isFn(composer.contains)&&composer.contains(ae))composerFocused=true
}catch{}
const clearanceAboveComposer=88
const dashMaxHeight=Math.max(150,Math.round(actualRect.top-clearanceAboveComposer-72))
return{hasComposer:true,isEmptyHome,centerX:Math.round(actualRect.left+actualRect.width/2),dashBottom:Math.round(vh-actualRect.top+clearanceAboveComposer),dashMaxHeight,composerLeft:Math.round(actualRect.left),composerRight:Math.round(actualRect.right),composerWidth:Math.round(actualRect.width),composerTop:Math.round(actualRect.top),composerHeight:Math.round(actualRect.height),wingSpaceLeft,wingSpaceRight,composerFocused,centerRect,companionsLeft:Math.round(actualRect.right-102),companionsTop:Math.round(actualRect.top-102),}},destroy:resetShift,}}
function makeFactory(){return(requireFn)=>{const module={exports:{}}
let _aTd=null
let _lDp=null
let _cCx=null
function disposeLayer(){if(!_lDp)return
try{_lDp()
}catch(err){warn('layer dispose failed',err)}
_lDp=null}
function applyLayer(overrides){const service=_rSv(_cCx,'theme')
if(!service||!isFn(service.overrideTokens))return false
disposeLayer()
try{const dispose=service.overrideTokens(_LS,overrides)
_lDp=typeof dispose==='function'?dispose:null
return true
}catch(err){warn('overrideTokens failed',err)
return false}}
function _sHM(_tS,mode){if(!_tS||!isFn(_tS.setTheme))return
if(mode!=='dark'&&mode!=='light'&&mode!=='system')return
try{const snap=isFn(_tS.getTheme)?_tS.getTheme():null
const curPref=snap&&snap.preference
const curActive=snap&&snap.active&&snap.active.id
if(mode==='system'&&curPref==='system')return
if(mode!=='system'&&curPref===mode&&curActive===mode)return
_tS.setTheme(mode)
}catch{}}
function mountSlots(ctx,deps,ledger){let react=null
try{react=requireFn('react')
}catch(err){warn('react unavailable:',_dEr(err))
return false}
if(!react||!isFn(react.createElement)||!isFn(react.useState)){return false}
const slots=_rSv(ctx,'slots')
if(!slots||!isFn(slots.inject)||!isFn(slots.register)){return false}
let ui=null
try{ui=createUi({createElement:react.createElement,useState:react.useState,useEffect:react.useEffect,useRef:react.useRef,store:deps.store,media:deps.media,getDiagnostics:deps.getDiagnostics,getStats:deps.getStats,getComposerGeo:deps.getComposerGeo,getLang:deps.getLang,})
}catch(err){warn('createUi failed:',_dEr(err))
return false}
try{const d1=slots.inject('shell.overlay',function*(){yield slots.register({name:'shell.overlay',id:PLUGIN_ID+'-studio',order:1100},ui.StudioOverlay)})
if(typeof d1==='function')ledger.add(d1)
const d2=slots.inject('settings.section',function*(){yield slots.register({name:'settings.section',id:PLUGIN_ID+'-settings',order:40,label:()=>_cTR(deps.getLang())('pluginTitle'),inject:()=>({}),},ui.SettingsSection)})
if(typeof d2==='function')ledger.add(d2)
}catch(err){warn('slots registration failed:',_dEr(err))
return false}
return true}
function apply(ctx){if(_aTd){try{_aTd()
}catch(err){warn('previous teardown failed',err)}}
const ledger=createLedger()
const report={id:PLUGIN_ID,version:VERSION,loadedAt:new Date().toISOString(),checks:[],services:{},registry:[],tokens:-1,locale:false,themeApi:[],themeTokens:-1,themeTokenNames:[],themeSnapshot:null,theme:_DP.theme,colorMode:_DP.colorMode,accent:_DP.accent,corners:_DP.corners,enabled:_DP.enabled,layer:false,layerTokens:0,scheme:'dark',ui:false,prefs:null,drift:null,conflict:null,}
const teardown=()=>{ledger.run()
if(_aTd===teardown)_aTd=null}
_aTd=teardown
_cCx=ctx
if(ctx&&isFn(ctx.effect)){ctx.effect(()=>teardown,PLUGIN_ID+': teardown')}
const doc=typeof document==='undefined'?null:document
const win=typeof window!=='undefined'?window:null
const storage=win&&win.localStorage?win.localStorage:null
const configForms=_rSv(ctx,'configForms')
const _tS=_rSv(ctx,'theme')
const _iHP=(()=>{try{const snap=_tS&&isFn(_tS.getTheme)?_tS.getTheme():null
return(snap&&snap.preference)||null
}catch(err){return null}
})()
const store=createStore(storage,configForms)
const media=_cMM()
const _sSt=doc?_cMS(doc,_SI):null
const _uSt=doc?_cMS(doc,_UI):null
const _fM=doc?_cFM(doc):null
const _pG=doc?_cPG(doc):null
const _hA=_cHA(doc)
const root=doc&&doc.documentElement
let _wD=null
let scheme=doc?readScheme(doc):'dark'
let reducedMotion=false
try{reducedMotion=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches
}catch(err){reducedMotion=false}
ledger.add(()=>{if(_iHP&&_tS&&isFn(_tS.setTheme)){try{_tS.setTheme(_iHP)
}catch{}}})
ledger.add(()=>disposeLayer())
ledger.add(()=>{if(_wD){_wD()
_wD=null}})
ledger.add(()=>media.destroy())
ledger.add(()=>{if(_fM)_fM.destroy()})
ledger.add(()=>{if(_pG)_pG.destroy()})
ledger.add(()=>_hA.destroy())
ledger.add(()=>{if(_sSt)_sSt.destroy()
if(_uSt)_uSt.destroy()})
ledger.add(()=>{if(doc)_cRO(doc)})
const _cRA=()=>{if(root&&isFn(root.removeAttribute)){;[ROOT_ATTR,_SC,_CN,_MT,_WA,_CA,_PG].forEach((a)=>root.removeAttribute(a))}}
ledger.add(_cRA)
const render=()=>{const prefs=store.get()
const theme=findTheme(prefs.theme)||THEMES[0]
if(prefs.enabled){_sHM(_tS,prefs.colorMode)
}else if(_iHP){_sHM(_tS,_iHP)}
const _eSc=prefs.enabled&&(prefs.colorMode==='dark'||prefs.colorMode==='light')?prefs.colorMode:scheme
const wpActive=prefs.enabled&&prefs.wallpaper!=='none'
const overrides=_bOV(theme,{accent:prefs.accent,wallpaperActive:wpActive,scrim:prefs.wallpaperScrim,})
report.enabled=prefs.enabled
report.theme=theme.id
report.colorMode=prefs.colorMode
report.accent=prefs.accent
report.corners=prefs.corners
report.scheme=_eSc
report.prefs=Object.assign({},prefs)
report.layerTokens=Object.keys(overrides).length
if(_uSt){_uSt.set(_bUC({theme,scheme:_eSc,prefs,reducedMotion}))}
if(!prefs.enabled){disposeLayer()
report.layer=false
if(_sSt)_sSt.set('')
if(_wD){_wD()
_wD=null}
if(_fM)_fM.setEnabled(false)
if(_pG)_pG.setEnabled(false)
_hA.destroy()
_cRA()
return}
if(root&&isFn(root.setAttribute)){const sa=(k,v)=>{if(v)root.setAttribute(k,v)
else if(isFn(root.removeAttribute))root.removeAttribute(k)}
sa(ROOT_ATTR,VERSION)
sa(_SC,_eSc)
sa(_CN,prefs.corners)
sa(_MT,reducedMotion?'off':prefs.motion)
sa(_WA,wpActive?prefs.wallpaper:null)
sa(_CA,prefs.causticEdge?'on':null)
sa(_PG,prefs.surface&&prefs.pointerGlow&&!reducedMotion?'on':null)}
report.layer=applyLayer(overrides)
if(_sSt){_sSt.set(_bSC({theme,scheme:_eSc,prefs,reducedMotion}))}
if(_wD){_wD()
_wD=null}
if(doc&&wpActive){const seed=resolveSeed(theme,_eSc,prefs.accent)
const animated=!reducedMotion&&prefs.motion==='full'
_wD=_mWP(doc,prefs.wallpaper,media.getInfo(),seed,_eSc==='dark',animated)}
if(_fM)_fM.setEnabled(Boolean(prefs.font))
if(_pG)_pG.setEnabled(Boolean(prefs.surface&&prefs.pointerGlow&&!reducedMotion))
if(doc)_sRO(doc)}
const rerender=()=>{try{render()
}catch(err){warn('render failed',err)}}
ledger.add(store.subscribe(rerender))
ledger.add(media.subscribe(rerender))
if(doc){ledger.add(watchScheme(doc,(next)=>{scheme=next
rerender()}))
ledger.add(_wRO(doc,()=>_sRO(doc)))}
if(win&&isFn(win.addEventListener)){const onKeyDown=(event)=>{if(!event||!event.altKey||!event.shiftKey)return
if(String(event.key||'').toLowerCase()!=='s')return
if(isFn(event.preventDefault))event.preventDefault()
const cur=store.get()
store.set({dockVisible:true,dockOpen:!cur.dockOpen})}
win.addEventListener('keydown',onKeyDown)
ledger.add(()=>win.removeEventListener('keydown',onKeyDown))}
media.load().then(()=>{if(store.get().wallpaper==='custom')rerender()})
rerender()
const probeOverrides=_bOV(THEMES[0],{accent:'auto',wallpaperActive:false,scrim:0.82})
_rHP(ctx,requireFn,doc,Object.keys(probeOverrides),report)
report.ui=mountSlots(ctx,{store,media,getDiagnostics:()=>({drift:report.drift,conflict:report.conflict}),getStats:()=>_cWS(ctx,doc),getComposerGeo:()=>{const p=store.get()
return _hA.measure(Boolean(p.enabled&&p.dashboard&&!p.dashboardCollapsed))},getLang:()=>detectLocale(ctx,doc),},ledger)
addCheck(report,'ui.slots',report.ui,report.ui?'studio + settings registered':'ui unavailable')
if(win){win[PROBE_KEY]=report
ledger.add(()=>{if(win[PROBE_KEY]===report)delete win[PROBE_KEY]})
win[API_KEY]={id:PLUGIN_ID,version:VERSION,themes:THEMES.map((item)=>({id:item.id,tone:item.tone,label:item.label})),accents:ACCENTS.map((item)=>({id:item.id,label:item.label,swatch:item.swatch})),corners:_VC.slice(),prefs:()=>store.get(),setPrefs:store.set,reset:store.reset,restoreOfficial:()=>store.set({enabled:false}),enable:()=>store.set({enabled:true}),getTheme:()=>store.get().theme,setTheme:(id)=>{const t=findTheme(id)
if(!t)return false
store.set({theme:id,colorMode:t.tone,enabled:true})
return true},exportPreset:()=>store.exportJson(),importPreset:(raw)=>store.importJson(raw),stats:()=>_cWS(ctx,doc),contrastRatio,resolveSeed,rerender,report:()=>win[PROBE_KEY],}
ledger.add(()=>{delete win[API_KEY]})}
return report}
module.exports={name:PLUGIN_ID,inject:SERVICE_INJECT,apply}
return module.exports}}
window.__ModuleLoader__.load({id:'dsh-sapphire-skin',factory:makeFactory(),})
})()
