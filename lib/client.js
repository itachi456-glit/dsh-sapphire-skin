/* dsh-sapphire-skin v0.5.0 (MIT) */
;(()=>{
'use strict'
const VERSION='0.5.0'
const _w='dsh-sapphire-skin',_ao='dsh-sapphire-skin',_an='dsh-sapphire-skin:probe',h$='data-dsh-sapphire-skin',B$='data-dsh-sapphire-scheme',z$='data-dsh-sapphire-corners',A$='data-dsh-sapphire-motion',$O='data-dsh-sapphire-wallpaper-active',$Q='data-dsh-sapphire-caustic',$k='data-dsh-sapphire-pointer-glow',$R='data-dsh-sapphire-home',$l='data-dsh-sapphire-shift',_ar='dsh-sapphire-skin-style',_as='dsh-sapphire-skin-ui-style',$P='data-dsh-sapphire-wallpaper',E$='dsh-sapphire-skin:prefs',_am='dsh-sapphire-skin-media',_H='wallpapers',$S='custom',Y_='__dshSapphireSkin',$A='__dshSapphireSkinProbe',_bv=['theme','slots'],C$=['theme','slots','configForms','locale','sessions','workspaces','uiSession','modules','connection','remote',],_at=400,_c={enabled:true,theme:'sapphire-abyss',colorMode:'dark',accent:'auto',corners:'balanced',surface:true,surfaceIntensity:0.82,causticEdge:true,pointerGlow:true,motion:'full',font:true,wallpaper:'liquid-sapphire',whaleBreach:true,wallpaperBlur:12,wallpaperBrightness:0.86,wallpaperScrim:0.58,dashboard:true,dashboardCollapsed:false,companions:true,ornaments:true,dockVisible:true,dockOpen:false,},_bu=['dark','light','system'],D$=['sharp','balanced','soft'],_aq=['full','subtle','off'],_ap=['none','liquid-sapphire','matrix-mist','aurora','starfield','frost-caustic','custom'],isFn=(v)=>typeof v==='function',clamp=(v,lo,hi)=>(v<lo?lo:v>hi?hi:v),M_X=Math.max,M_N=Math.min,M_R=Math.round,M_S=Math.sin,M_A=Math.abs,M_F=Math.floor,M_D=Math.random,isArr=Array.isArray,oKeys=Object.keys,sp=(el,k,v)=>el&&el.style&&isFn(el.style.setProperty)&&el.style.setProperty(k,v),rp=(el,k)=>el&&el.style&&isFn(el.style.removeProperty)&&el.style.removeProperty(k),qs=(p,s)=>(p&&isFn(p.querySelector)?p.querySelector(s):null),rAF=(f)=>(typeof requestAnimationFrame==='function'?requestAnimationFrame(f):0),cAF=(id)=>id&&typeof cancelAnimationFrame==='function'&&cancelAnimationFrame(id),onEv=(t,n,f,rm,o)=>t&&isFn(t[rm?'removeEventListener':'addEventListener'])&&t[rm?'removeEventListener':'addEventListener'](n,f,o)
const J_={pluginTitle:'蓝宝石光学工作台|Sapphire Optical Studio',masterEnable:'启用蓝宝石皮肤|Enable Sapphire Skin',restoreOfficial:'一键还原官方外观|Restore Official Look',reEnableSkin:'重新启用蓝宝石皮肤|Enable Sapphire Skin',officialModeHint:'当前已还原为 DSH 官方默认外观，随时可重新开启。|DSH official appearance is restored. Re-enable anytime.',tabAppearance:'外观|Theme',tabCraft:'光学|Optics',tabAmbient:'氛围|Ambient',tabWidgets:'工作台|Studio',tabSystem:'系统|System',sectionColorMode:'明暗外观|Appearance Mode',modeDark:'深海暗夜|Midnight Dark',modeLight:'晨晶浅色|Crystal Light',modeSystem:'跟随系统|System',sectionTheme:'蓝宝石主题|Sapphire Themes',sectionAccent:'强调色|Accent Tone',sectionCorners:'圆角几何|Corner Geometry',sectionCraft:'光学质感与棱镜顶光|Optical Craft & Caustic Edge',sectionMotion:'阻尼动效|Choreographed Motion',sectionWallpaper:'环境氛围与壁纸工作室|Ambient Backdrop & Wallpaper',sectionWidgets:'首页与伴侣挂件|Home Dashboard & Companions',sectionSystem:'预设与维护|Presets & Maintenance',toggleSurface:'蓝宝石切面材质（晶面高光 / 发丝边 / 毛玻璃）|Gem Facet Glass (Specularity / Rim / Blur)',toggleCaustic:'输入框蓝宝石棱镜顶光折射边|Composer Sapphire Caustic Top Edge',togglePointerGlow:'鼠标跟随边缘折射光刃|Mouse-Tracking Edge Refraction Glow',toggleFont:'精工字体栈优化|Refined Typography Stack',toggleDashboard:'空会话首页：蓝宝石数据概览与热力图|Home Overview Card & Activity Heatmap',toggleCompanions:'输入框上沿：原创蓝宝石像素伴侣|Composer Pixel Sapphire Companions',toggleOrnaments:'深海折光 · 输入框边缘微光|Abyssal Refraction · Composer Edge Light',toggleDock:'显示右上角快捷控制按钮|Show Top-Right Quick Button',labelSurfaceIntensity:'光影质感强度|Optical Intensity',labelBlur:'壁纸模糊度|Wallpaper Blur',labelBrightness:'壁纸亮度|Wallpaper Brightness',labelScrim:'对话区护眼遮罩|Conversation Scrim',cornerSharp:'锐利|Sharp',cornerBalanced:'均衡|Balanced',cornerSoft:'温润|Soft',motionFull:'流体阻尼|Fluid',motionSubtle:'轻柔|Subtle',motionOff:'关闭|Off',wpNone:'纯净无纹|Clean',wpLiquid:'流光蓝宝|Liquid Sapphire',wpMatrix:'深渊测绘|Neural Abyss',wpAurora:'极夜洋流|Hadal',wpStarfield:'荧光生命|Bioluminescence',wpFrost:'静谧蓝渊|Pelagic',wpCustom:'本地媒体|Local Media',toggleWhaleBreach:'巨鲸自动巡游|Whale encounters',btnWhaleBreach:'召唤巨鲸|Call whale',btnBreach:'观看鲸跃|Whale breach',uploadMedia:'导入图片 / 视频|Import Image / Video',clearMedia:'清除本地媒体|Clear Media',mediaHint:'支持 PNG / JPG / WebP / MP4 / WebM，仅保存在本机浏览器中。|Supports PNG / JPG / WebP / MP4 / WebM. Stored locally in IndexedDB.',mediaLoaded:'已载入本地壁纸|Local wallpaper active',mediaEmpty:'尚未选择本地文件|No local file imported',mediaError:'文件读取失败，请确认格式受浏览器支持|Failed to load media file',exportConfig:'导出配置|Export',importConfig:'导入配置|Import',resetDefaults:'恢复默认|Reset',copiedHint:'配置 JSON 已复制到剪贴板|Preset JSON copied to clipboard',importedHint:'配置已导入并生效|Preset imported and applied',importError:'配置格式无效，未能导入|Invalid preset JSON',dockTooltip:'蓝宝石光学工作台 (Alt+Shift+S)|Sapphire Optical Studio (Alt+Shift+S)',dockClose:'收起|Collapse',statusConflict:'检测到其他第三方皮肤标记，建议仅启用一套皮肤插件以避免配色叠加。|Another third-party skin marker was detected. Keeping only one skin active is recommended.',statusDrift:'检测到宿主令牌目录变动，已自动降级兼容运行。|Host token catalog changed; running in fail-soft compatibility mode.',statusStorageLocal:'偏好已保存在本机浏览器本地存储。|Preferences persisted in browser localStorage.',shortcutHint:'Alt+Shift+S|Alt+Shift+S',dashTabOverview:'概览|Overview',dashSessions:'会话总数|Sessions',dashWorkspaces:'工作区数|Workspaces',dashRecent30d:'近 30 天会话|Last 30 Days',dashCurrentTheme:'当前光学方案|Active Optics',dashHeatmapLow:'少|Less',dashHeatmapHigh:'多|More',dashSubLocal:'本机实时统计|Local live stats',dashNoWorkspaces:'暂无已识别的工作区，打开侧边栏即可同步。|No workspaces detected yet.',dashShortcutStudio:'呼出 / 收起蓝宝石控制中心|Toggle Sapphire Studio Drawer',dashShortcutNew:'新建会话（宿主快捷键）|New Session (Host Shortcut)',dashShortcutRestore:'一键还原官方外观（在工作台内点击）|One-Click Restore Official Look',dashCollapse:'折叠|Minimize',dashExpand:'展开概览|Show Overview',}
function _1(raw){if(!raw||typeof raw!=='string')return'zh'
return raw.toLowerCase().startsWith('en')?'en':'zh'}
function _bB(ctx,doc){try{const loc=ctx&&(isFn(ctx.get)?ctx.get('locale'):ctx.locale)
if(loc){if(isFn(loc.getLocale))return _1(loc.getLocale())
if(typeof loc.current==='string')return _1(loc.current)
if(typeof loc.locale==='string')return _1(loc.locale)
if(typeof loc.language==='string')return _1(loc.language)}
}catch{}
try{const K_=doc&&doc.documentElement&&doc.documentElement.getAttribute&&doc.documentElement.getAttribute('lang')
if(K_)return _1(K_)
}catch{}
try{if(typeof navigator!=='undefined'&&navigator.language)return _1(navigator.language)
}catch{}
return'zh'}
function $U(lang){const idx=lang==='en'?1:0
return(key)=>{const raw=Object.prototype.hasOwnProperty.call(J_,key)?J_[key]:null
if(!raw)return key
const p=raw.indexOf('|')
return p<0?raw:idx?raw.slice(p+1):raw.slice(0,p)}}
const B_='canvas surface1 surface2 surface3 overlay sidebar bubble input text1 text2 text3 accentFill accentHover accentText codeBg tooltipBg toastBg toastLabel onAccent'.split(' ')
function _K(mode,raw){const vals=raw.split(' ')
const out={mode}
for(let i=0;i<B_.length;i++)out[B_[i]]=vals[i]
return out}
const THEMES=[{id:'sapphire-abyss',tone:'dark',label:{zh:'深海蓝宝',en:'Sapphire Abyss'},dark:_K('dark','#060C1A #0A1328 #0F1C38 #16274C #192C54 #040915 #0D1933 #0B162E #EAF1FF #A6BCE6 #809AC9 #2356D8 #2C63EB #72A6FF #081022 #050B18 #112042 #EAF1FF #FFFFFF'),light:_K('light','#F2F6FC #FFFFFF #EBF2FB #DFE9F7 #FFFFFF #E5EEF9 #E7F0FC #FFFFFF #0A162D #33486E #4E658C #1D51D8 #1642B8 #1D51D8 #EEF4FC #0A162D #0A162D #F2F6FC #FFFFFF'),},{id:'cobalt-slate',tone:'dark',label:{zh:'午夜钴蓝',en:'Cobalt Slate'},dark:_K('dark','#070B13 #0C121F #121A2C #19243B #1C2842 #050810 #0F1727 #0D1422 #E6ECF7 #9FB2CF #7E93B5 #214CC4 #2B5AD6 #6F9CF5 #090E18 #050810 #131D30 #E6ECF7 #FFFFFF'),light:_K('light','#F4F6FA #FFFFFF #ECEFF6 #E1E6F0 #FFFFFF #E7ECF4 #E9EEF7 #FFFFFF #0C1422 #394761 #52627E #214BC2 #193CA1 #214BC2 #F0F3F9 #0C1422 #0C1422 #F4F6FA #FFFFFF'),},{id:'crystal-porcelain',tone:'light',label:{zh:'晨晶蓝瓷',en:'Crystal Porcelain'},light:_K('light','#E3EEFC #F7FBFF #E7F1FD #D7E6FC #F9FCFF #DCE9FA #E0ECFD #F8FBFF #081733 #26416E #3E5B8A #1B52DE #1341BC #164AD1 #EBF3FE #081733 #081733 #F4F8FF #FFFFFF'),dark:_K('dark','#071021 #0C1830 #122242 #192E57 #1D3461 #050B18 #0F1E3A #0C1932 #ECF3FF #AAC1E8 #829CC9 #2458DD #2E66F0 #7BAEFF #091428 #050B18 #122242 #ECF3FF #FFFFFF'),},{id:'glacier-mist',tone:'light',label:{zh:'冰川雾蓝',en:'Glacier Mist'},light:_K('light','#DCF0F5 #F3FBFC #E1F2F7 #CEE8F0 #F6FCFD #D3EAF1 #DBEFF5 #F5FCFD #071D29 #20495E #356075 #0B688A #08526E #0A6282 #E6F4F8 #071D29 #071D29 #F1F9FB #FFFFFF'),dark:_K('dark','#050D14 #091520 #0F202E #162D40 #1A344A #040A10 #0C1B27 #091622 #E6F1F7 #9EB8C9 #7C99AD #176A99 #1E7CB0 #62BBE6 #061019 #040A10 #0F202E #E6F1F7 #FFFFFF'),},],mkA=(accentFill,accentHover,accentText)=>({accentFill,accentHover,accentText,onAccent:'#FFFFFF'}),ACCENTS=[{id:'auto',label:{zh:'主题原色',en:'Theme Auto'},swatch:'#2356D8',light:null,dark:null},{id:'royal',label:{zh:'皇家蓝宝',en:'Royal Sapphire'},swatch:'#2563EB',light:mkA('#1E50D8','#163FB8','#1E50D8'),dark:mkA('#2458DF','#2E66F0','#75A9FF')},{id:'cyan',label:{zh:'冰川青晶',en:'Glacier Cyan'},swatch:'#0EA5E9',light:mkA('#0D6A8A','#095570','#0D6A8A'),dark:mkA('#0E7094','#1382AB','#5CCAEF')},{id:'indigo',label:{zh:'紫晶深靛',en:'Amethyst Indigo'},swatch:'#6366F1',light:mkA('#4740D6','#3832B5','#4740D6'),dark:mkA('#514ADF','#615AEB','#A39EFF')},{id:'titanium',label:{zh:'钛银极简',en:'Titanium Mono'},swatch:'#64748B',light:mkA('#33445E','#26344A','#33445E'),dark:mkA('#475B7A','#556B8F','#B7CBE8')},],CORNERS={sharp:{sm:'4px',md:'6px',lg:'9px',xl:'12px',pill:'7px'},balanced:{sm:'6px',md:'10px',lg:'14px',xl:'18px',pill:'999px'},soft:{sm:'8px',md:'14px',lg:'18px',xl:'24px',pill:'999px'},}
function $B(id){for(let i=0;i<THEMES.length;i++){if(THEMES[i].id===id)return THEMES[i]}
return null}
function _bS(id){for(let i=0;i<ACCENTS.length;i++){if(ACCENTS[i].id===id)return ACCENTS[i]}
return ACCENTS[0]}
function resolveSeed(theme,scheme,$C){const base=scheme==='dark'?theme.dark:theme.light
const accent=_bS($C),L_=accent&&(scheme==='dark'?accent.dark:accent.light)
if(!L_)return Object.assign({},base)
return Object.assign({},base,L_)}
function mix(color,percent,base){return'color-mix(in srgb, '+color+' '+percent+'%, '+base+')'}
function alpha(color,percent){return'color-mix(in srgb, '+color+' '+percent+'%, transparent)'}
function r_(hex){const clean=String(hex).replace('#','').trim()
if(clean.length!==6)return[0,0,0]
return[parseInt(clean.slice(0,2),16),parseInt(clean.slice(2,4),16),parseInt(clean.slice(4,6),16),]}
function _bC(fg,bg,opacity){const a=M_X(0,M_N(1,opacity))
return[fg[0]*a+bg[0]*(1-a),fg[1]*a+bg[1]*(1-a),fg[2]*a+bg[2]*(1-a),]}
function p_(rgb){const chan=rgb.map((v)=>{const s=v/255
return s<=0.03928?s/12.92:Math.pow((s+0.055)/1.055,2.4)})
return 0.2126*chan[0]+0.7152*chan[1]+0.0722*chan[2]}
function contrastRatio(hexA,hexB,q_){const fg=r_(hexA)
const bg=r_(hexB),_bK=q_!==void 0?_bC(fg,bg,q_):fg,l1=p_(_bK),l2=p_(bg),lighter=M_X(l1,l2),darker=M_N(l1,l2)
return(lighter+0.05)/(darker+0.05)}
function _by(wallpaperActive,scrim,layer){if(!wallpaperActive)return 100
const s=M_X(0.15,M_N(0.95,typeof scrim==='number'?scrim:0.64)),_4=M_R(18+s*62),map={base:M_X(16,M_N(72,_4-24)),sidebar:M_X(58,M_N(92,_4+12)),layer1:M_N(95,M_X(76,_4+24)),layer2:M_N(96,M_X(80,_4+28)),layer3:M_N(97,M_X(84,_4+32)),overlay:M_N(98,M_X(90,_4+36)),}
return map[layer]}
function I$(seed,opts){const dark=seed.mode==='dark'
const t1=seed.text1,af=seed.accentFill,ah=seed.accentHover,at=seed.accentText,_J=!!(opts&&opts.wallpaperActive),scrim=opts&&typeof opts.scrim==='number'?opts.scrim:0.76
const surf=(color,layer)=>{const pct=_by(_J,scrim,layer)
return pct>=100?color:alpha(color,pct)}
const s1=surf(seed.surface1,'layer1'),s2=surf(seed.surface2,'layer2'),s3=surf(seed.surface3,'layer3'),sb=surf(seed.sidebar,'sidebar'),t1a=(p)=>alpha(t1,p),afa=(p)=>alpha(af,p),B0='#000000',W0='#ffffff',mnu=alpha(seed.overlay,dark?84:88),t={},add=(pfx,obj)=>{for(const k of oKeys(obj))t[pfx+k]=obj[k]},A='--dsw-alias-'
add(A,{'brand-primary':af,'brand-primary-invert':seed.canvas,'brand-text':t1,'brand-primary-new-colorprimary-new-color':af,'menu-icon':seed.text2,link:at,'state-business-primary':at,'state-business-tertiary':mix(af,18,seed.canvas),'switch-thumb':dark?mix(t1,60,seed.canvas):W0,'toast-bg':seed.toastBg,'toast-label':seed.toastLabel,'tooltip-bg':seed.tooltipBg,'tooltip-key-bg':mix(seed.tooltipBg,82,W0),'turn-trigger-bg':seed.codeBg,'turn-trigger-bg-hover':t1a(8),'settings-card-fill':s1,'settings-card-stroke':t1a(9),'menu-group-header-fill':alpha(seed.surface3,92),})
add(A+'bg-',{base:surf(seed.canvas,'base'),'layer-1':s1,'layer-2':s2,'layer-3':s3,overlay:surf(seed.overlay,'overlay'),'module-platform':s2,'multi-select':s2,'document-preview':s2,skeleton:t1a(6),'document-selection':afa(32),'mask-1':alpha(B0,dark?52:24),'mask-2':alpha(B0,dark?24:12),'mask-3':alpha(B0,48),'mask-photo':alpha(B0,88),'mask-drop':dark?alpha(seed.canvas,72):alpha(W0,72),})
add(A+'border-',{l1:t1a(dark?7:6),l2:t1a(dark?11:10),'l2-darkmode-thin':t1a(7),l3:t1a(dark?16:14),l4:t1a(dark?22:18),inverted:t1a(7),inverted2:t1a(9),})
add(A+'button-',{'primary-fill':af,'primary-hover':ah,'primary-dimmed':mix(af,18,seed.surface1),'info-fill':af,'info-hover':ah,'contrast-fill':mix(t1,86,seed.canvas),'elevated-fill':s1,'floating-fill':s2,'floating-hover':s3,'ghost-active-border':seed.text3,'ghost-active-fill':s2,'ghost-active-hover':s3,'tool-bar-fill':t1a(30),'tool-bar-fill-invisible':t1a(18),'tool-bar-hover':t1a(44),})
add(A+'interactive-bg-',{hover:t1a(6),active:t1a(10),'hover-accent':afa(16),'hover-solid':s3,'hover-danger':alpha('#ec1313',dark?16:6),})
add(A+'label-',{primary:t1,secondary:seed.text2,tertiary:seed.text3,caption:mix(seed.text3,86,seed.canvas),dimmed:mix(seed.text2,42,seed.canvas),'primary-bluish':mix(at,68,t1),'primary-dimmed':t1,'primary-foreground':seed.onAccent,'primary-inverted':seed.canvas,'document-preview':seed.text2,shimmer:alpha(dark?W0:B0,dark?42:28),'deep-diving':at,'deep-diving-shimmer':mix(at,55,t1),})
add(A+'markdown-',{'code-block':seed.codeBg,'code-block-banner':s2,'inline-code':mix(af,12,seed.surface1),citation:s2,placeholder:s2,tag:s3,'code-segment-selected':s3,'code-segment-unselected':seed.codeBg,})
add(A+'scrollbar-',{'bg-l1':t1a(16),'bg-l2':t1a(22),'hover-l1':t1a(30),'hover-l2':t1a(38),})
add(A+'onboarding-',{accent:at,'card-fill':s1,'checkbox-border':t1a(14),'secondary-fill':s2,})
const P='--dsw-specific-'
add(P,{bubble:surf(seed.bubble,'layer2'),'bubble-highlight':mix(af,16,seed.bubble),'input-major':surf(seed.input,'layer1'),'login-input':s2,selector:s2,tip:s2,menu:mnu,})
add(P+'sidebar-',{fill:sb,'nav-item-active':mix(af,14,seed.sidebar),'nav-item-active-accent':mix(af,24,seed.sidebar),'nav-item-hover':t1a(6),'glass-fill':sb,'glass-collapsed-fill':sb,tint:afa(10),'wash-top':afa(11),'wash-top-clear':afa(0),'wash-bottom':afa(9),'wash-bottom-clear':afa(0),})
t['--dsw-menu-surface-fill']=mnu
t['--dsw-elevation-prominent']=dark
?'0 22px 54px rgba(2, 8, 24, 0.52), 0 2px 10px rgba(2, 8, 24, 0.36)'
:'0 18px 44px rgba(15, 42, 105, 0.14), 0 2px 8px rgba(15, 42, 105, 0.08)'
return t}
function H$(theme,opts){const $C=opts&&opts.accent?opts.accent:'auto'
const _bX=resolveSeed(theme,'light',$C),_cc=resolveSeed(theme,'dark',$C),light=I$(_bX,opts),dark=I$(_cc,opts),_S={},names=oKeys(light)
for(let i=0;i<names.length;i++){const name=names[i]
_S[name]={light:light[name],dark:dark[name]}}
return _S}
const EASE='~N.22,1,.36,1)',af=(s,p)=>alpha(s.accentFill,p),at=(s,p)=>alpha(s.accentText,p),bf=(v)=>'-webkit-backdrop-~t'+v+';backdrop-~t'+v+';',B='~q~gr);',C='~2~gc);'+B,TR='~2~5;',EL='~H~Fhidden;text-~Fellipsis;',FX='~C~A',PN='~f;',CSS_TOK={0:'background-image:',1:'background-size:',2:'background:',3:'border-radius:',4:'border-color:',5:'transparent',6:'transform:',7:'box-shadow:',8:'transition:',9:'radial-gradient(',a:'linear-gradient(',b:'position:absolute;inset:0;',c:'position:',d:'opacity:',e:'font-size:',f:'pointer-events:none',g:'var(--u-',h:'var(--dss-',i:'display:',j:'padding:',k:'color:',l:'height:',m:'width:',n:'justify-content:',o:'translate3d(',p:'font-weight:',q:'border:1px solid ',r:'border:',s:'animation:',t:'filter:',u:'margin-bottom:',v:'rgba(',w:'mask-image:',x:'cursor:pointer;',y:'drop-shadow(0 0 ',z:'inset 0 1px 0 ',A:'align-items:center;',B:'display:grid;',C:'display:flex;',D:'text-align:center;',E:'flex-wrap:wrap;',F:'overflow:',G:'z-index:',H:'white-space:nowrap;',I:'letter-spacing:',J:'line-height:',K:'max-height:',L:'max-width:',M:'border-radius:999px;',N:'cubic-bezier(',O:'ease-in-out infinite',P:'will-change:transform;',Q:'[data-active="true"]',R:'[data-focused="true"]',S:'[data-composer-card]',T:'[data-sidebar-scrollport]',U:'.dss-',V:'px;',W:'px ',X:'center',Y:'solid ',Z:'ease','!':'color-mix(in srgb,','@':'rgba(255,255,255,','#':'justify-content:space-between;',$:'position:fixed;','%':'pointer-events:auto;','^':'grid-template-columns:','&':'display:inline-flex;','*':'overflow-y:auto;',},_ae=(arr,sep)=>arr.join(sep===void 0?'\n':sep).replace(/~([0-9a-zA-Z!@#$%^&*])/g,(_,k)=>CSS_TOK[k])
function t_(motion,reducedMotion){if(reducedMotion||motion==='off'){return{micro:'0ms',panel:'0ms',overlay:'0ms',animated:false}}
if(motion==='subtle'){return{micro:'120ms',panel:'180ms',overlay:'200ms',animated:false}}
return{micro:'180ms',panel:'260ms',overlay:'300ms',animated:true}}
function _aE(preset,seed,dark){const rg=(pos,col,end)=>'~9'+pos+','+col+' 0%,~5 '+end+')'
const lin=(deg,mid)=>'~a'+deg+'deg,'+seed.canvas+' 0%,'+seed.surface2+(mid?' '+mid+','+seed.surface3:'')+' 100%)',s3=(p)=>alpha(seed.surface3,p),cfgs={'liquid-sapphire':[[rg('92% 72% at 16% 12%',af(seed,dark?34:22),'62%'),rg('76% 64% at 86% 24%',at(seed,dark?24:20),'60%'),rg('84% 72% at 54% 96%',s3(dark?52:54),'68%'),lin(156,'52%')]],'matrix-mist':[[rg('88% 72% at 50% 0%',af(seed,dark?26:18),'66%'),rg('66% 58% at 86% 90%',at(seed,dark?20:16),'68%'),rg('58% 54% at 14% 84%',s3(dark?40:48),'72%'),lin(168,'54%')]],starfield:[[rg('76% 64% at 22% 16%',af(seed,dark?30:20),'64%'),rg('62% 55% at 78% 82%',at(seed,dark?24:18),'65%'),lin(165)]],'frost-caustic':[[rg('80% 64% at 18% 10%',at(seed,dark?32:26),'62%'),rg('68% 58% at 84% 22%',af(seed,dark?28:22),'60%'),rg('84% 68% at 48% 96%',s3(dark?50:54),'68%'),lin(142,'50%')]],},hit=cfgs[preset]
return(hit?hit[0]:[rg('96% 74% at 14% 6%',af(seed,dark?40:28),'60%'),rg('80% 70% at 88% 14%',at(seed,dark?28:22),'58%'),rg('90% 80% at 50% 104%',s3(dark?54:52),'64%'),lin(160,'52%')]).join(',')}
function J$(baseColor,seed,dark,opacityPct){const facetHi=dark?'~@.065)':'~@.72)'
const facetLo=at(seed,dark?8:12),sheen=dark?at(seed,12):'~@.58)'
return['~9280~Wcircle at ~hmx,-400px) ~hmy,-400px), '+sheen+' 0%,~5 70%)','~a135deg, '+facetHi+' 0%,~5 48%, '+facetLo+' 100%)',alpha(baseColor,opacityPct),].join(', ')}
function $T(push,selector,seed,dark){const core=dark?'#E0F2FE':'#FFFFFF'
const mid=dark?'#38BDF8':seed.accentFill,edge=at(seed,dark?75:58)
push(selector+'::after{content:"";~cabsolute;inset:-1~V~3inherit;~j1.5~V~f;~G2;~2~9240~Wcircle at ~hmx,-400px) ~hmy,-400px), '+core+' 0%, '+mid+' 26%, '+edge+' 50%,~5 74%);-webkit-mask:~a#fff 0 0) content-box,~a#fff 0 0);-webkit-mask-composite:xor;mask:~a#fff 0 0) content-box,~a#fff 0 0);mask-composite:exclude;~d~hma,0);~8opacity 220ms ~Z;')
push('}')}
function _aC(model){const prefs=model.prefs
if(!prefs.enabled)return''
const dark=model.scheme==='dark',seed=resolveSeed(model.theme,model.scheme,prefs.accent),corners=CORNERS[prefs.corners]||CORNERS.balanced,_j=t_(prefs.motion,model.reducedMotion),$d=M_X(0,M_N(1,typeof prefs.surfaceIntensity==='number'?prefs.surfaceIntensity:0.82)),_J=prefs.wallpaper!=='none',M_=M_R((dark?11:18)+$d*(dark?9:12)),_bY=dark?(0.07+$d*0.12).toFixed(3):(0.76+$d*0.22).toFixed(3),_bZ=M_R((dark?20:16)+$d*(dark?20:14)),blurPx=M_R(16+$d*12),root='html['+h$+']',S=root+' ',$I='html['+$O+']',v_='html['+$Q+']',$E='html['+$k+'="on"]',out=[],push=(...s)=>out.push(...s),W='['+$P+']'
push(root+'{--dr-s: '+corners.sm+';--dr-m: '+corners.md+';--dr-l: '+corners.lg+';--dss-r-xl: '+corners.xl+';--dr-p: '+corners.pill+';--de: '+EASE+';--dss-dur-micro: '+_j.micro+';--dd-p: '+_j.panel+';--dd-o: '+_j.overlay+';--dss-rim: '+alpha(dark?seed.accentText:seed.accentFill,M_)+';--dss-rim-s: '+alpha(dark?seed.accentText:seed.accentFill,M_+12)+';--dss-spec:~@ '+_bY+');--dss-spec-lo: '+af(seed,dark?14:10)+';--dss-glow: '+af(seed,_bZ)+';--dss-ring: '+at(seed,dark?56:48)+';--dss-blur: '+blurPx+'~V--dss-sat: '+(dark?'160%':'182%')+';--dss-sh: '+(dark?'0 14~W36~W~v1,5,18,.54),0 1~W3~W~v1,5,18,.4)':'0 10~W28~W~v14,52,130,.11),0 2~W6~W~v14,52,130,.06)')+';--dss-sh-f: '+(dark?'0 24~W56~W~v1,5,18,.66),0 3~W12~W~v1,5,18,.46)':'0 20~W46~W~v14,52,130,.16),0 3~W10~W~v14,52,130,.08)')+';--dss-wp-blur: '+M_R(prefs.wallpaperBlur)+'~V--dss-wp-bright: '+Number(prefs.wallpaperBrightness).toFixed(2)+';}',S+'::selection{~2 '+af(seed,34)+';~kinherit}',S+'::-webkit-scrollbar{~m8~V~l8px}',S+'::-webkit-scrollbar-track{~2~5}',S+'::-webkit-scrollbar-thumb{~2 '+alpha(seed.text1,18)+';~r2~W~Y~5;~Mbackground-clip:content-box}',S+'::-webkit-scrollbar-thumb:hover{~2 '+alpha(seed.text1,36)+';background-clip:content-box}')
if(prefs.surface){push(S+'~S{')
push('~crelative;~3~hr-xl);~q~hrim);~2 '+J$(seed.input,seed,dark,dark?76:68)+';~7~hsh),~z~hspec),inset 0 -1~W0 ~hspec-lo);'+bf('blur(~hblur)) saturate(~hsat))'),'~8border-color ~hdur-micro) var(--de),box-shadow var(--dd-p) var(--de);}',S+'~S:focus-within{~4~hring);~7~hsh-f),~z~hspec),inset 0 -1~W0 ~hspec-lo),0 0 0 1~W'+at(seed,dark?28:22)+';}')
if(prefs.causticEdge){push(v_+' ~S::before{')
push('content:"";~cabsolute;left:10%;right:10%;top:-1~V~l1.5~V~f;~M~G1;~2~a90deg,~5 0%, '+af(seed,82)+' 22%,#38BDF8 50%, '+alpha('#818CF8',90)+' 78%,~5 100%);~d '+(dark?'0.92':'0.82')+';~8opacity var(--dd-p) var(--de),left var(--dd-p) var(--de),right var(--dd-p) var(--de);}')
push(v_+' ~S:focus-within::before{left:3%;right:3%;~d1}')}
if(prefs.pointerGlow){$T(push,$E+' ~S',seed,dark)}
const sendSel=['发送','Send','send','Submit'].map((k)=>S+'~S button[aria-label*="'+k+'"]').join(', '),e$=['发送','Send','send','Submit'].map((k)=>S+'~S button[aria-label*="'+k+'"]:not(:disabled)').join(', ')
push(sendSel+'{~3var(--dr-p);~8transform ~hdur-micro) var(--de),box-shadow ~hdur-micro) var(--de),filter ~hdur-micro) ~Z}',e$+'{~2~a180deg, '+seed.accentHover+' 0%, '+seed.accentFill+' 100%);~k '+seed.onAccent+';~70 4~W14~W~hglow),~z~@.36)}',e$+':hover{~6translateY(-1px) scale(1.04);~tbrightness(1.08)}',e$+':active{~6translateY(0) scale(.95)}',S+'~T nav button, '+S+'~T [role="treeitem"]{~3var(--dr-m);~crelative;~8background-color ~hdur-micro) var(--de),color ~hdur-micro) var(--de)}',S+'~T nav button:hover, '+S+'~T [role="treeitem"]:hover{background-~kvar(--dsw-alias-interactive-bg-hover)}',S+'~T [aria-selected="true"], '+S+'~T [aria-current="page"], '+S+'~T ~Q{~7inset 2.5~W0 0 '+seed.accentText+'}',S+'[data-slot="sidebar.session.action"] button{~3var(--dr-m);~q~hrim);~2 '+alpha(seed.surface1,dark?72:66)+';~7~z~hspec);~8background-color ~hdur-micro) var(--de),border-color ~hdur-micro) var(--de)}',S+'[data-slot="sidebar.session.action"] button:hover{~4~hring)}',S+'[data-dsh-panel-host], '+S+'[data-sidebar-right-panel], '+S+'[data-dsh-bottom-panel]{~4~hrim)}',S+'pre{~3var(--dr-l);~q~hrim);~7~z~hspec)}',S+':not(pre) > code{~3var(--dr-s);~q'+at(seed,dark?24:20)+';~j.1em .36em}',S+'kbd{~3var(--dr-s);~q~hrim-s);~2~a180deg, '+seed.surface1+' 0%, '+seed.surface2+' 100%);~70 1.5~W0 ~hrim-s),~z~hspec);~j.12em .44em;~e.84em}',S+'blockquote{border-left:2.5~W~Y'+seed.accentText+';~2 '+af(seed,dark?9:7)+';~30 var(--dr-m) var(--dr-m) 0}')
push(S+'[role="menu"], '+S+'[role="listbox"], '+S+'[role="dialog"]{~3var(--dr-l);~q~hrim);~7~hsh-f),~z~hspec);'+bf('blur(~hblur)) saturate(~hsat))')+'}')}
if(_J){push($I+' body, '+$I+' #root, '+$I+' [data-rightbar-collapsed], '+$I+' [data-dsh-~X-col]{~2~5}')
push(W+'{~$inset:0;~G-1;~f;~Fhidden;~2 '+_aE(prefs.wallpaper,seed,dark)+'}',W+' ~Uwp-canvas{~b~m100%;~l100%;~iblock}',W+' ~Uwp-media{~b~m100%;~l100%;object-fit:cover;~tblur(~hwp-blur)) brightness(~hwp-bright));~6scale(1.06)}',W+' ~Uwp-scrim{~b~2 '+(prefs.wallpaper==='custom'?alpha(seed.canvas,M_R(prefs.wallpaperScrim*68)):'~985% 75% at 50% 45%,~5 0%, '+alpha(seed.canvas,dark?42:24)+' 100%)')+'}',W+' ~Uwp-flow{~cabsolute;inset:-10%;~f}',W+' ~Uflow-orb{~cabsolute;~Mwill-change:transform}',W+' ~Uflow-a{left:4%;top:4%;~m58%;~l54%;~2~9closest-side, '+af(seed,dark?38:26)+' 0%, '+at(seed,dark?14:10)+' 56%,~5 100%)}',W+' ~Uflow-b{right:2%;top:18%;~m52%;~l56%;~2~9closest-side, '+at(seed,dark?30:24)+' 0%, '+alpha('#38BDF8',dark?14:10)+' 54%,~5 100%)}',W+' ~Uflow-c{left:24%;bottom:2%;~m56%;~l48%;~2~9closest-side, '+alpha('#6366F1',dark?28:18)+' 0%, '+af(seed,dark?14:10)+' 58%,~5 100%)}')
if(_j.animated){push('@keyframes dss-flow-1{0%{~6~o-4%,-3%,0) rotate(0deg) scale(1)}50%{~6~o14%,9%,0) rotate(16deg) scale(1.12)}100%{~6~o3%,14%,0) rotate(-10deg) scale(.96)}}')
push('@keyframes dss-flow-2{0%{~6~o5%,-5%,0) rotate(0deg) scale(1.04)}50%{~6~o-14%,10%,0) rotate(-18deg) scale(.94)}100%{~6~o-4%,-10%,0) rotate(12deg) scale(1.1)}}@keyframes dss-flow-3{0%{~6~o-6%,4%,0) scale(1)}50%{~6~o12%,-11%,0) scale(1.14)}100%{~6~o-10%,-4%,0) scale(.95)}}',W+' ~Uflow-a{~sdss-flow-1 19s ~O alternate}',W+' ~Uflow-b{~sdss-flow-2 25s ~O alternate}')
push(W+' ~Uflow-c{~sdss-flow-3 31s ~O alternate}')}
const gSub=alpha(dark?seed.accentText:seed.accentFill,dark?5:6),gMaj=alpha(dark?'#38BDF8':seed.accentFill,dark?11:12)
push(W+' ~Uwp-grid{~b~f;~0~a'+gSub+' 1px,~5 1px),~a90deg, '+gSub+' 1px,~5 1px),~a'+gMaj+' 1px,~5 1px),~a90deg, '+gMaj+' 1px,~5 1px);~132~W32px,32~W32px,128~W128px,128~W128~V-webkit-~w~988% 82% at 52% 48%,~v0,0,0,.45) 0%,#000 58%,~v0,0,0,.22) 100%);~w~988% 82% at 52% 48%,~v0,0,0,.45) 0%,#000 58%,~v0,0,0,.22) 100%);}')
if(prefs.pointerGlow&&!model.reducedMotion){const pSub=alpha(dark?'#38BDF8':seed.accentFill,dark?24:20)
const pMaj=alpha(dark?'#E0F2FE':seed.accentFill,dark?36:30),pHalo=alpha(dark?'#38BDF8':seed.accentFill,dark?14:9),pMask='~9250~Wcircle at ~hgx,-400px) ~hgy,-400px),#000 0%,~v0,0,0,.5) 44%,~5 100%)'
push(W+' ~Uwp-probe{~b~f;~d~hga,0);~8opacity 280ms ~Z;~0~9220~Wcircle at ~hgx,-400px) ~hgy,-400px), '+pHalo+' 0%,~5 72%),~a'+pSub+' 1px,~5 1px),~a90deg, '+pSub+' 1px,~5 1px),~a'+pMaj+' 1px,~5 1px),~a90deg, '+pMaj+' 1px,~5 1px);~1100% 100%,32~W32px,32~W32px,128~W128px,128~W128~V-webkit-~w '+pMask+';~w '+pMask+';')
push('}')}
if(_j.animated){push('@keyframes dss-optic-sweep{0%{~6~o-120%,-18%,0) skewX(-24deg);~d0}12%{~d1}52%{~d.7}68%,100%{~6~o220%,18%,0) skewX(-24deg);~d0}}')
push(W+' ~Uwp-sweep{~cabsolute;inset:-10% 0;~m34%;~f;~P~2~a90deg,~5 0%, '+alpha(dark?'#38BDF8':seed.accentFill,dark?5:4)+' 42%, '+alpha(dark?'#E0F2FE':seed.accentText,dark?9:7)+' 50%, '+alpha(dark?'#818CF8':seed.accentFill,dark?5:4)+' 58%,~5 100%);~sdss-optic-sweep 15s ~O;')
push('}')}}
return _ae(out)}
function _aD(model){const dark=model.scheme==='dark'
const seed=resolveSeed(model.theme,model.scheme,model.prefs.accent),_j=t_(model.prefs.motion,model.reducedMotion),$E='html['+$k+'="on"]',$F=J$(seed.surface1,seed,dark,dark?80:66),cardBg=alpha(seed.surface2,dark?68:62),rim=alpha(dark?seed.accentText:seed.accentFill,dark?22:24),hi=dark?'~@.14)':'~@.92)',hiLo=af(seed,dark?16:12),hover=af(seed,dark?14:9),shadow=dark
?'0 24~W56~W~v1,5,18,.66),0 2~W10~W~v1,5,18,.45)'
:'0 18~W44~W~v14,52,130,.14),0 2~W8~W~v14,52,130,.08)'
const out=[],push=(...s)=>out.push(...s)
push('~Uui{--u-bg: '+alpha(seed.surface1,dark?82:70)+';--u-c: '+cardBg+';--u-r: '+rim+';--u-hi: '+hi+';--u-hl: '+hiLo+';--u-h: '+hover+';--u-t: '+seed.text1+';--u-t2: '+seed.text2+';--u-t3: '+seed.text3+';--u-a: '+seed.accentFill+';--u-at: '+seed.accentText+';--u-oa: '+seed.onAccent+';--u-sh: '+shadow+';~k~gt);font-family: '+n_+';~e13~Vline-~l1.5;box-sizing:border-box;}~Uui *{box-sizing:border-box}~Ulauncher{~$top:51~Vright:calc(~hright-offset,14px) + 74px);~G1200;~m28~V~l28~V~38~V~q~gr);~2 '+$F+';~k~gat);~70 4~W12~W~v2,12,36,.18),~z~ghi);'+bf('blur(18px) saturate(180%)'),'~Bplace-items:~X;~x~%~j0;~8transform '+_j.micro+' '+EASE+',border-color '+_j.micro+' ~Z;}~Ulauncher:hover{~6scale(1.07);~4~gat)}~Ulauncher:active{~6scale(.94)}~Ulauncher[data-enabled="false"]{~d.65;~tgrayscale(.6)}~Udrawer{~$top:86~Vright:~hright-offset,14px);~G1200;~m332~V~Kcalc(100vh - 110px);~*~%~j14~V~316~V~q~gr);~2 '+$F+';~7~gsh),~z~ghi),inset 0 -1~W0 ~ghl);'+bf('blur(28px) saturate(185%)'),'~sdss-drawer-in '+_j.overlay+' '+EASE+' both;}@keyframes dss-drawer-in{from{~d0;~6translateY(-8px) scale(.98)}to{~d1;~6none}}')
if(model.prefs.pointerGlow){$T(push,$E+' ~Udrawer',seed,dark)
$T(push,$E+' ~Udash',seed,dark)}
push('~Uhead{'+FX+'~#gap:8~V~u10px}~Ubrand{'+FX+'gap:8px}~Ubrand-title{~p600;~e13.5px}~Ubrand-sub{~e11~V~k~gt3)}~Uicon-btn{'+B+'~2~gh);~k~gt2);~m26~V~l26~V~38~V~Bplace-items:~X;~x~j0;~e14px}~Uicon-btn:hover,~Udash-mini:hover,~Ustat-click:hover,~Uprompt-chip:hover,~Uws-item:hover,~Ubtn:hover{~4~gat)}~Uicon-btn:hover,~Udash-mini:hover,~Uws-item:hover{~k~gt)}~Utabs{~B~^repeat(5,1fr);gap:4~V~j3~V~310~V'+C+'~u10px}~Utab{~x~rnone;~37~V~j5~W2~V~e11.5~V'+TR+'~k~gt2);text-align:~X}~Utab:hover{~k~gt)}~Utab~Q{~2~ga);~k~goa);~p600}html['+$R+'="1"] ['+$l+'="1"]{~6translateY(~hhome-shift,0px));~8transform '+_j.panel+' '+EASE+'}~Udash-wrap{~$~G900;~%~6translateX(-50%);~8opacity '+_j.panel+' ~Z}~Udash{~crelative;~m520~V~Lcalc(100vw - 340px);~*~j10~W13~V~315~V~2 '+$F+';'+B,'~7~gsh),~z~ghi),inset 0 -1~W0 ~ghl);'+bf('blur(26px) saturate(185%)'),'}~Udash-top{'+FX+'~#gap:6~V~u8px}~Udash-right{'+FX+'gap:8px}~Utech-badge{~&~Agap:5~Vfont:600 9.5px/1 '+$8+';~I.08em;~k~gt3);~j4~W7~V~M'+C+'}~Ulive-dot{~m6~V~l6~V~M~2~gat);~70 0 8~W~gat)}~Udash-pills{~Cgap:3~V~j2~V~38~V~2~gh);'+B+'}~Udash-pill{~x~rnone;'+TR+'~k~gt2);~j3~W9~V~36~V~e11.5px}~Udash-pill~Q{~2 '+alpha(seed.surface1,dark?92:95)+';~k~gt);~p600;~7~z~ghi)}~Udash-grid{~B~^repeat(3,1fr);gap:6~V~u9px}~Ustat{~j7~W10~V~310~V'+C+'~7~z~ghi)}~Ustat-click{~x~8border-color 180ms ~Z}~Ustat-label{~e10.5~V~k~gt3);~u2px}~Ustat-val{~e16~V~p700;line-~l1.2;~I-0.02em;font-variant-numeric:tabular-nums;~k~gt)}~Ustat-val-sm{~e12.5~V~p600;line-~l1.3;~k~gat);margin-top:2~V'+EL+'}~Ustat-sub{~e10~V~k~gt3);margin-top:1px}~Uheat-head{'+FX+'~#~e10.5~V~k~gt3);~u4~Vgap:6px}~Uheat-info{~k~gt2);font-variant-numeric:tabular-nums;'+EL+'}~Uheat-legend{'+FX+'gap:3~Vflex:none}~Uheat-cal{~Bgap:3~V~n~X}~Uheat-months{~B~^repeat(18,11px);gap:3~Vpadding-left:18~V~e9.5~V~k~gt3);line-~l1.1}~Uheat-m{white-space:nowrap}~Uheat-body{~Calign-items:flex-start;gap:5px}~Uheat-days{~Bgrid-template-rows:repeat(7,11px);gap:3~V~m13~V~e9~Vline-~l11~V~k~gt3);text-align:right}~Uheat-grid{~Bgrid-template-rows:repeat(7,11px);grid-auto-columns:11~Vgrid-auto-flow:column;gap:3px}~Uheat-cell{~m11~V~l11~V~32.5~V~2 '+af(seed,dark?11:10)+';~q'+at(seed,8)+';~x~8transform 120ms ~Z,border-color 120ms ~Z}~Uheat-cell:hover{~6scale(1.22);~4~gat);~G1}~Uheat-cell[data-lv="1"]{~2 '+af(seed,38)+'}~Uheat-cell[data-lv="2"]{~2 '+af(seed,62)+'}~Uheat-cell[data-lv="3"]{~2 '+at(seed,84)+'}~Uheat-cell[data-lv="4"]{~2 '+seed.accentText+';~70 0 7~W'+at(seed,70)+'}~Uheat-cell[data-today="true"]{~4 '+(dark?'#EFF9FF':seed.accentFill)+';~70 0 0 1~W'+alpha(dark?'#EFF9FF':seed.accentFill,65)+'}~Uheat-cell[data-pin="true"]{~4#38BDF8;~6scale(1.16)}~Uheat-cell[data-future="true"]{~d.2;~f}~Uheat-swatch{~m9~V~l9~V~32~V~iinline-block;cursor:default}~Uhub-pane{~Bgap:7px}~Uhub-input-row{~Cgap:6px}~Uhub-input{flex:1;min-~m0;~j6~W9~V~38~V'+C+'~k~gt);~e12~Voutline:none}~Uhub-input:focus{~4~gat)}~Uhub-add{flex:none;~m32~V~j5~W0}~Utodo-list{~Bgap:5~V~K126~Voverflow-y:auto}~Utodo-item{'+FX+'gap:7~V~j5~W8~V~38~V'+C+'~e12px}~Utodo-item[data-done="true"] ~Utodo-txt{text-decoration:line-through;~k~gt3)}~Utodo-check{~m16~V~l16~V~35~V'+B+TR+'~k~gat);~e11~V~Bplace-items:~X;~x~j0;flex:none}~Utodo-txt{flex:1;min-~m0;'+EL+'}~Utodo-del{~rnone;'+TR+'~k~gt3);~x~e13~V~j0 3~Vline-~l1}~Utodo-del:hover{~k#f87171}~Uhub-foot{'+FX+'~#~e11~V~k~gt3)}~Uhub-link{~rnone;'+TR+'~k~gat);~x~e11~V~j0}~Upomo{~Bgap:8~V~D~j4~W0}~Upomo-modes{~C~n~X;gap:4px}~Upomo-time{font:700 32px/1.1 '+$8+';~I.04em;~k~gt);text-shadow:0 0 18~W'+at(seed,38)+'}~Upomo-bar{~l5~V~M~2~gh);~Fhidden}~Upomo-fill{~l100%;~M~2~a90deg, '+seed.accentFill+',#38BDF8);~8width 400ms ~Z}~Uprompt-grid{~B~^repeat(2,1fr);gap:6~V~K126~Voverflow-y:auto}~Uprompt-chip{'+FX+'gap:4~V~j5~W8~V~39~V'+C+'}~Uprompt-go{flex:1;min-~m0;~rnone;'+TR+'~k~gt);~e11.5~Vtext-align:left;~x~j0;'+EL+'}~Uws-list{~B~^repeat(2,1fr);gap:6px}~Uws-item{~j6~W9~V~39~V'+C+'~e11.5~V~k~gt2);text-align:left;~x'+EL+'}~Ukey-list{~Bgap:5px}~Ukey-row{'+FX+'~#~j5~W9~V~39~V'+C+'~e11.5~V~k~gt2)}~Udash-mini-wrap{~$top:51~Vright:calc(~hright-offset,14px) + 110px);~G1200;pointer-events:auto}~Udash-mini-wrap[data-dock="false"]{right:calc(~hright-offset,14px) + 74px)}~Udash-mini{~l28~V~j0 11~V~M'+B+'~2 '+$F+';~k~gt2);~e12~V~x~&~Agap:6~V~7~gsh);'+bf('blur(16px)')+'}~Uornament-layer{~$~G880;'+PN+'~kvar(--o-c1);'+(dark?'--o-c1:#55ccff;--o-c3:#a6b8ff;--o-hi:#daffff;':'--o-c1:#1469bb;--o-c3:#6665bd;--o-hi:#315b92;')+'}~Uornament-layer svg{~cabsolute;~Fhidden}~Uornament-layer ~Uframe-corner{~$~d .35}~Uwing,~Ucrown{~d .78}~Ufacet-rail{~d .86}')
if(_j.animated){push('@keyframes dss-ray{from{stroke-dashoffset:14}50%{~d .65}to{stroke-dashoffset:-100}}')
push('~Ufacet-rail{~8opacity 1.2s}~Uornament-layer~R ~Ufacet-rail{~d1}[data-beat] ~Ufiligree-pulse{stroke-dasharray:14 104;~sdss-ray .72s ~Z-out}')
push('[data-beat] ~Upulse-2{animation-delay: .1s}')}
push('~Ucompanions{~$~G950;~l108~V'+PN+'~Fvisible}~Usprite-btn{~cabsolute;left:0;top:0;~%cursor:grab;touch-action:none;user-select:none;~rnone;~2~5;~j0;~l108~V~Calign-items:flex-end;~n~X;~P~tdrop-shadow(0 5~W10~W~v2,10,28,.42))}~Usprite-btn[data-role="hero"]{~m100~V~G2}~Usprite-btn[data-role="pet"]{~m48~V~G1;image-rendering:pixelated}~Usprite-btn[data-bridge="native"]{image-rendering:pixelated}~Usprite-btn:hover{~tdrop-shadow(0 8~W14~W'+at(seed,58)+')}~Usprite-btn[data-dragging="true"]{cursor:grabbing;~G5;~tdrop-shadow(0 18~W20~W~v2,10,28,.56))}~Usprite-body{~Bplace-items:end ~X;transform-origin:~X bottom;will-change:transform}~Uhero-stage{~crelative;~m100~V~l108~V~Calign-items:flex-end;~n~X;~Fvisible}~Uhero-vid{~cabsolute;left:50%;bottom:-4~V~m192~V~l108~V~6translateX(-50%);object-fit:contain;~f;~8opacity 90ms ~Z}~Usprite-tip{~cabsolute;bottom:112~Vleft:50%;~6translateX(-50%);~H~j4~W10~V~39~V~2~gbg);'+B+'~k~gt);~e11.5~V~7~gsh);'+PN+'}~Usprite-btn[data-role="pet"] ~Usprite-tip{bottom:56~V~e10.5~V~j2~W7px}~Upet-ripple{~cabsolute;bottom:-2~V~m72~V~l18~V~M~r2~W~Y~gat);~70 0 14~W'+at(seed,68)+';'+PN+'~sdss-ripple-out 580ms ~N.16,1,.3,1) forwards}@keyframes dss-ripple-out{0%{~d.92;~6translateX(-50%) scale(.32)}100%{~d0;~6translateX(-50%) scale(1.7)}}~Usettings{~Bgap:12~V~L680px}~Ugroup{~Bgap:8~V~j11~V~312~V'+C+'~7~z~ghi)}~Ugroup-title{~e11~V~p600;~I.06em;text-~6uppercase;~k~gt3)}~Utheme-grid{~B~^repeat(2,1fr);gap:7px}~Utheme-card{~x'+B+'~310~V~j7~W9~V'+TR+'~k~gt);text-align:left;'+FX+'gap:8~V~8border-color '+_j.micro+' ~Z,background-color '+_j.micro+' ~Z}~Utheme-card:hover{~2~gh)}~Utheme-card~Q{~4~gat);~2 '+af(seed,16)+'}~Uswatch-orb{~m18~V~l18~V~Mflex:none;~q~@.34)}~Utheme-name{~e12~V~p500;'+EL+'}~Uaccent-row{~C~Egap:6px}~Uaccent-chip{~x~&~Agap:5~V~j4~W9~V~M'+B+TR+'~k~gt2);~e11.5px}~Uaccent-chip:hover{~2~gh);~k~gt)}~Uaccent-chip~Q{~4~gat);~k~gt);~2 '+af(seed,16)+'}~Udot{~m8~V~l8~V~Mflex:none}~Useg{~C~Egap:5px}~Useg-btn{~xflex:1 1 auto;~j5~W8~V~38~V~e11.5~V'+B+TR+'~k~gt2);text-align:~X}~Useg-btn:hover{~2~gh);~k~gt)}~Useg-btn~Q{~4~gat);~2~ga);~k~goa);~p500}~Urow{'+FX+'~#gap:10~V~j3~W0}~Urow-label{~e12~V~k~gt2)}~Uswitch{~x~m34~V~l19~V~M'+B+'~2~gh);~crelative;~j0;flex:none;~8background-color '+_j.micro+' ~Z,border-color '+_j.micro+' ~Z}~Uswitch[data-on="true"]{~2~ga);~4~ga)}~Uswitch-knob{~cabsolute;top:2~Vleft:2~V~m13~V~l13~V~M~2#fff;~8transform '+_j.micro+' '+EASE+'}~Uswitch[data-on="true"] ~Uswitch-knob{~6translateX(15px)}~Uslider-row{~Bgap:3px}~Uslider-head{~C~#~e11.5~V~k~gt2)}~Urange{~m100%;accent-~k~ga);cursor:pointer}~Ubtn-row{~C~Egap:7px}~Ubtn{~xflex:1 1 auto;~j6~W10~V~39~V~e12~V~p500;'+B+'~2~gh);~k~gt);text-align:~X}~Ubtn-primary{~2~ga);~4~ga);~k~goa)}~Ubtn-danger{~k#f87171;~4~v248,113,113,.35);~2~v248,113,113,.08)}~Unotice{~e11.5~V~k~gt3);~j6~W9~V~38~V~2~gh)}~Uwarn{~k#f59e0b;~q~v245,158,11,.32);~2~v245,158,11,.08)}~Ufile-input{~inone}')
return _ae(out,'')}
function oceanLight(el,scene){let gl
try{gl=el.getContext('webgl2',{antialias:false,depth:false,alpha:false,failIfMajorPerformanceCaveat:true})
}catch(err){return null}
if(!gl)return null
const prog=gl.createProgram()
const shader=(kind,source)=>{const sh=gl.createShader(kind)
gl.shaderSource(sh,'#version 300 es\n'+source)
gl.compileShader(sh)
gl.attachShader(prog,sh)
gl.deleteShader(sh)}
shader(gl.VERTEX_SHADER,'out vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=vec2(p.x,1.-p.y);gl_Position=vec4(2.*p-1.,0,1);}')
shader(gl.FRAGMENT_SHADER,['precision highp float;in vec2 uv;out vec4 color;uniform float t;const int m='+scene+';','void main(){float x=uv.x,y=uv.y;','float a=(x-.68+.39*y)/(1.+y)+.04*sin(t*.24);','float r=a*94.+sin(38.*a+t*.6)+.4*sin(56.*a-t);','float ray=.66+.071*sin(r)+.044*sin(r*2.4+t)+.027*sin(7.*r-t);','float sun=exp(-9.*a*a-3.95*y)*ray;','float u=x*5.-.43*t,v=y*6.+.6*sin(u+.51*t)+.24*sin(2.*u+y*3.);','float f=sin(v+.65*sin(u-v+.2*t))+ .26*sin(2.*v+u-.34*t);','float edge=1./(1.+95.*f*f);float w=.55+.45*cos(2.*u+v);','vec3 sea=vec3(.009,.036,.089)+vec3(.01,.15,.32)*exp(-3.1*y);','vec3 glow=vec3(.018,.48,1.07)*sun+vec3(.62,1.,.95)*sun*sun;','vec3 flow=m==1?vec3(.14,.18,.91):vec3(.02,.49,.78);','if(m==5)flow=vec3(.01,.72,.63);','float power=m==1?.48:m==3?.35:m==5?.19:.065;','vec3 col=sea+glow*(m==4?1.2:m==1?.62:.21)+flow*power*(.36+.3*f+.68*edge)*(.28+.72*w);','if(m==4)col+=vec3(.25,.42,.65)*sun*exp(-67.*y)*sin(y*490.+sin(u*3.+y*45.)*2.+t);','if(m==3)col*=vec3(.6,.69,.78);','color=vec4(col,1.);}',].join(''))
gl.linkProgram(prog)
const dispose=()=>{gl.deleteProgram(prog)
const ext=gl.getExtension('WEBGL_lose_context')
if(ext)ext.loseContext()}
if(!gl.getProgramParameter(prog,gl.LINK_STATUS)){dispose()
return null}
gl.useProgram(prog)
const time=gl.getUniformLocation(prog,'t')
return{dispose,draw(t){gl.uniform1f(time,t)
gl.drawArrays(gl.TRIANGLES,0,3)},size(w,h){el.width=w
el.height=h
gl.viewport(0,0,w,h)},}}
function _aB(doc,canvas,mode,seed,dark,animated,whaleOn,hooks){if(!canvas.getContext)return()=>{}
const c=canvas.getContext('2d')
if(!c)return()=>{}
const win=doc.defaultView||window,blue=mode==='frost-caustic',sonar=mode==='matrix-mist',bio=mode==='starfield',liquid=mode==='liquid-sapphire',scene=liquid?1:sonar?2:blue?4:bio?5:3
const{sin,cos,PI,exp,min,max,random}=Math
const make=()=>doc.createElement('canvas'),field=make()
field.className='dss-wp-canvas'
field.style.opacity=dark?liquid?'.58':'1':'.19'
canvas.parentNode.insertBefore(field,canvas)
let gpu=animated&&oceanLight(field,scene)
const stats={renderer:gpu?'WebGL2':'Canvas',fps:0,frameMs:0}
hooks.stats=stats
const layer=(w,h)=>{const el=make()
el.width=w
el.height=h
return el.getContext('2d')}
const grad=(ctx,x,y,u,v,...colors)=>{const z=ctx.createLinearGradient(x,y,u,v)
colors.forEach((color,i)=>z.addColorStop(i/(colors.length-1),color))
return z}
let rays
const _F=()=>{if(rays)return
if(gpu)gpu.dispose()
gpu=null
stats.renderer='Canvas'
field.style.display='none'
rays=layer(900,450)
rays.fillStyle=grad(rays,0,0,0,450,blue?'#0856a3':'#072957','#041839','#010919')
rays.fillRect(0,0,900,450)
for(let i=0;i<165;i++){const x=random()*900
rays.setTransform(1,0,(x-640)/1300-.32,1,x,0)
rays.globalAlpha=(blue?.13:.046)*exp(-((x-552)**2)/74000)
rays.fillStyle=grad(rays,0,0,0,160+random()*300,'#87ecff','#0575ed00')
rays.fillRect(0,0,2+random()**2*60,450)}}
if(!gpu)_F()
const trench=!liquid&&!bio,terrain=trench&&layer(1440,510),scan=trench&&layer(1440,510),ridge=(x,k)=>458+k*57-(sonar?395:310)*((x-700)/720)**2*(1+.09*sin(x*.019+k)+.027*cos(x*.07)+.01*sin(x*.26))+42*sin(x*.008+k)
if(trench){for(let k=0;k<3;k++){terrain.fillStyle=grad(terrain,0,0,0,510,['#0a438476','#073869a6','#041939'][k],'#01081a')
terrain.beginPath()
terrain.moveTo(0,510)
for(let x=0;x<=1440;x++)terrain.lineTo(x,ridge(x,k))
terrain.lineTo(1440,510)
terrain.fill()}
scan.fillStyle=dark?'#65dfff':seed.accentFill
for(let x=0;x<1440;x+=4){for(let j=0;j<86;j++){const y=ridge(x+sin(x*.009+j*.04)*j,1)+j*3.7+9*sin(x*.022+j*.16)
if(y<510&&random()>.17){scan.globalAlpha=random()*(1-j/90)
scan.fillRect(x,y,1.8,1.6)}}}}
const paths=new Map()
const path=(d,fill,stroke,weight,moving)=>{let p=paths.get(d)
if(!p){p=new Path2D(d)
if(!moving)paths.set(d,p)}
if(fill){c.fillStyle=fill
c.fill(p)}
if(stroke){c.strokeStyle=stroke
c.lineWidth=weight
c.stroke(p)}
return p}
function drawWhale(phase){const tail=sin(phase-1.2)*32
const tip=sin(phase-2)*.25
c.save()
c.translate(271,12+tail)
c.rotate(tip)
path('M-20 -6 C18 -7 48 -45 123 -42 Q93 -36 70 -16 Q46 2 22 2 L28 8 C0 33 -34 25 -81 59 C-60 23 -29 13 -16 4 Z',grad(c,10,-42,24,51,'#3982ac','#0b325a','#041731','#071932','#123456'))
path('M-5 -6 C31 -14 54 -46 123 -42 M-80 58 Q-60 29 -18 11',null,'#7ae1ff8c',1.6)
c.restore()
path('M-138 16 Q-100 78 -35 106 Q-51 92 -59 77 L-101 15Z','#09284b')
const back='M-317 -9 Q-315 -18 -291 -24 Q-287 -28 -283 -26 Q-263 -34 -250 -35 Q-244 -39 -239 -37 Q-218 -39 -194 -46 Q-181 -53 -167 -52 C-91 -71 18 -48 86 -32 C111 -26 122 -42 141 -37 Q132 -24 153 -16',body=back+' C183 -5 223 '+(tail-2)+' 273 '+(tail+2)+' L278 '+(tail+19)+' C219 '+(tail+21)+' 187 30 115 39 C43 49 -25 73 -150 52 Q-203 47 -258 33 C-287 25 -307 15 -316 2 Q-319 -3 -317 -9Z',shell=path(body,grad(c,0,-59,-8,59,'#3184ad','#0c395d','#061d3b','#03112b','#04132b','#173754'),null,0,true)
c.save()
c.clip(shell)
path('M-317 -8 C-273 -5 -221 15 -180 13 C-152 14 -144 53 6 52 L-29 90 L-346 34Z',grad(c,-211,3,-216,60,'#02112a','#102746','#4e7891'))
path('M-312 -11 Q-210 -52 -151 -45 Q-45 -68 76 -26 Q-35 -63 -139 -30 Q-219 -35 -312 -11','#6ecbfa28')
path('M-316 -7 Q-253 -7 -190 12 Q-165 17 -146 11',null,'#010e21',2.7)
path('M-303 -8 Q-226 -3 -191 11',null,'#4995b28a',1.3)
path(back,null,grad(c,-290,0,166,0,'#7dd2ed','#d2ffff','#51b5e2','#017abe','#3a89b8'),4)
for(let i=0;i<9;i++){path('M'+(-316+i*2)+' '+(-2+i*2)+' Q-190 '+(14+i*8)+' -70 61',null,'#071931b8',1.5)}
c.restore()
path('M-183 8 Q-177 2 -164 7 Q-175 15 -183 8','#010a16','#175076',.9)
c.fillStyle='#8dcede'
c.fillRect(-177,6,2.5,1.3)
c.save()
c.translate(-119,25)
c.rotate(.09*sin(phase-.9))
const fin=path('M-8 11 Q-2 -13 30 -5 C63 2 83 33 106 49 Q139 75 191 95 C151 99 107 87 81 72 Q64 67 48 51 Q40 51 31 39 Q25 39 18 27 Q6 26 -8 11',grad(c,61,16,36,65,'#04142c','#09203a','#28577b','#8ab9c7'))
c.clip(fin)
path('M-4 0 Q53 58 113 76 Q157 91 192 95 Q106 98 5 77Z','#74d4ee38')
c.restore()}
const sea=hooks.sea||(hooks.sea={time:0,next:3,dir:1})
if(!animated||(!whaleOn&&sea.auto))sea.dur=0
const _aa=(jump,auto)=>{sea.auto=auto
sea.start=sea.time
sea.dir*=-1
sea.jump=jump
sea.dur=jump?7:24
sea.next=sea.start+sea.dur+32+random()*23}
if(animated)hooks.triggerWhale=()=>_aa(blue)
let w,h,_g,lastTs,_T,focusX,focusY,typed=-10,ping=-15,poll=0,busy=false,answered=-5,frames=0,elapsed=0
const _V=()=>{w=win.innerWidth||1280
h=win.innerHeight||800
const scale=min(win.devicePixelRatio||1,1.6,Math.sqrt(2200000/(w*h)))
canvas.width=M_R(w*scale)
canvas.height=M_R(h*scale)
c.scale(scale,scale)
const k=min(1,Math.sqrt(500000/(w*h)))
if(gpu)gpu.size(max(1,M_R(w*k)),max(1,M_R(h*k)))
C_()}
const _ai=Array.from({length:bio?450:198},()=>[random(),random(),random()**2,random()*6]),ink=dark?'#9beaff':seed.accentFill
const dot=(x,y,r)=>{c.beginPath()
c.arc(x,y,r,0,PI*2)
c.fill()}
function C_(){const t=sea.time
c.clearRect(0,0,w,h)
if(gpu)gpu.draw(t)
else{c.globalAlpha=dark?liquid?.55:1:.18
c.drawImage(rays.canvas,(.07*sin(t*.25)-.08)*w,0,1.16*w,h)
c.globalAlpha=dark?.09:.045
c.fillStyle=bio?'#15ffee':'#388fff'
for(let j=0;j<5;j++){const y=h*(.1+j*.21+.13*sin(j+t*.4))
c.beginPath()
c.moveTo(0,y)
c.bezierCurveTo(w*.38,y+h*.36,w*.65,y-h*.54,w,y)
c.bezierCurveTo(w*.58,y-h*.42,w*.3,y+h*.43,0,y+18)
c.fill()}}
if(whaleOn&&animated&&t>=sea.next)_aa(false,true)
let wx=-5000,wy=0,wakeStrength=0
if(sea.dur){const p=(t-sea.start)/sea.dur
if(p>=1)sea.dur=0
else{const jump=sea.jump
const arc=sin(PI*p),span=jump?.67:1.32,rise=jump?.41:.17,sc=min(w/1440,h/810)*(jump?.68:.94+.06*arc)
wx=w*(.5+sea.dir*span*(p-.5))
wy=h*((jump?.59:.38)-rise*arc)
const fade=min(1,p*6,(1-p)*5)
wakeStrength=fade*(jump?max(0,1-M_A(wy/h-.39)*5):1)
c.save()
c.globalAlpha=fade*(dark?1:.46)
if(jump&&blue){const line=h*.39
c.fillStyle=grad(c,0,line,0,line+h*.15,'#479dd3a3','#07447666','#05255a00')
c.fillRect(0,line-6,w,h*.16)
c.beginPath()
c.moveTo(0,0)
for(let x=0;x<=w+6;x+=6){c.lineTo(x,line+3*sin(x*.02+2*t)+sin(.14*x-4*t))}
c.lineTo(w,0)
c.fillStyle=grad(c,0,0,0,line,'#061630','#103977','#266392','#86c5e4')
c.fill()
c.clip()}
c.translate(wx,wy)
c.scale(-sea.dir*sc,sc)
c.rotate(Math.atan2(PI*rise*h*cos(PI*p),span*w))
drawWhale(t*(jump?1.6:.94))
c.restore()
if(jump&&blue){c.fillStyle=ink
c.strokeStyle=ink
c.lineWidth=1
for(const at of[.16,.84]){const q=(p-at+.086)*4
if(q<0||q>1)continue
c.globalAlpha=.64*sin(PI*q)
c.beginPath()
c.ellipse(w*(.5+sea.dir*span*(at-.5)),h*.39+4,w*.14*q,h*.011*q,0,0,PI*2)
c.stroke()
for(const[x,y,z]of _ai)dot(w*(.5+sea.dir*span*(at-.5)+(x-.5)*(.1+q*.24)),h*(.39-y*q*(1-q)*.31),z*2+.55)}}}}
if(animated&&t>=poll){poll=t+.5
const active=!!readPhase(doc)
if(active&&!busy)ping=t
if(!active&&busy)answered=t
busy=active}
const age=busy?(t-ping)%5:t-ping,probe=age<5?age/5:((t+3.7)%15)/15,sx=1800-2160*probe
if(trench){c.globalAlpha=dark?1:.14
c.drawImage(terrain.canvas,0,h*.37,w,h*.63)
c.globalAlpha=(sonar?.41:.105)+.33*max(0,1-(t-answered)/2)
c.drawImage(scan.canvas,0,h*.37,w,h*.63)
for(let x=M_F(sx/24)*24-312;x<=sx+312;x+=24){if(x<0||x>=1440)continue
c.globalAlpha=exp(-((x-sx)**2)/22000)
c.drawImage(scan.canvas,x,0,24,510,x*w/1440,h*.37,w/60,h*.63)}}
if(bio){for(let j=0;j<3;j++){const a=t*1.4+j*2
const pulse=sin(a)
c.save()
c.translate(w*(.15+.35*j+.06*cos(a/5)),h*(.45+.18*sin(a*.21+j))-pulse*7)
const size=min(w,h)/(750+250*j)
c.scale(size*(1-pulse*.11),size*(1+pulse*.1))
c.globalAlpha=.58
path('M-43 0 C-42 -58 42 -58 43 0 Q0 15 -43 0',grad(c,0,-43,0,6,ink,'#196cee18','#36e5ce88'),ink,1)
for(let k=-3;k<=3;k++){c.beginPath()
c.moveTo(9*k,2)
c.bezierCurveTo(k*6,32,k*12+11*pulse,44,k*14+21*cos(a),99-5*k*k)
c.stroke()}
c.restore()}}
const pull=max(0,1-(t-typed)/3)**2*min(1,(t-typed)*4)
c.fillStyle=ink
for(const[u,v,z,a]of _ai){let x=((u+t*(.007+z*.024))%1)*(w+100)-50
let y=((v+t*(.004+z*.009))%1)*(h+150)-75+46*sin(x*.006-t*.43+a)
const wake=!wakeStrength?0:wakeStrength*exp(-(((x-wx)/(.26*w))**2+((y-wy)/(.14*h))**2))
y+=(y-wy)*wake*1.7
if(pull){x+=(focusX-x)*pull*z*.18
y+=(focusY-y)*pull*z*.18}
const glow=max(wake,1-M_A(x/w-sx/1440)*6)
c.globalAlpha=(.12+z*.37+glow*.4)*(.75+.25*sin(t+a))
dot(x,y,.52+z*1.42)
if(bio||z>.93){c.globalAlpha*=.14
dot(x,y,2+z*3+glow*4)}}
c.globalAlpha=1}
const loop=(ts)=>{if(_T||doc.hidden)return
if(lastTs!=null){const dt=ts-lastTs
sea.time+=min(80,dt)/1000
frames++
elapsed+=dt
if(elapsed>=1000){stats.fps=M_R(1000*frames/elapsed)
stats.frameMs=M_R(10*elapsed/frames)/10
frames=elapsed=0}}
lastTs=ts
C_()
_g=rAF(loop)}
const $j=()=>{cAF(_g)
lastTs=null
frames=elapsed=stats.fps=stats.frameMs=0
if(animated&&!doc.hidden&&!_T)_g=rAF(loop)}
const off=animated&&watchComposer(doc,(card,send)=>{if(send)ping=sea.time
else if(sea.time-typed>.5){const box=card.getBoundingClientRect()
focusX=box.left+box.width/2
focusY=box.top+box.height/2
typed=sea.time}})
const events=(rm)=>{onEv(win,'resize',_V,rm)
onEv(doc,'visibilitychange',$j,rm)
onEv(field,'webglcontextlost',_F,rm)}
_V()
events(0)
$j()
return()=>{_T=true
hooks.stats=hooks.triggerWhale=null
cAF(_g)
events(1)
if(off)off()
if(gpu)gpu.dispose()}}
function d$(){return new Promise((resolve,reject)=>{if(typeof indexedDB==='undefined'){reject(new Error('IndexedDB unavailable'))
return}
try{const req=indexedDB.open(_am,1)
req.onupgradeneeded=()=>{const db=req.result
if(!db.objectStoreNames.contains(_H))db.createObjectStore(_H)}
req.onsuccess=()=>resolve(req.result)
req.onerror=()=>reject(req.error||new Error('IndexedDB open failed'))
}catch(err){reject(err)}})}
function _ax(){let _z=null
let _Q=null
const _r=[]
const $h=()=>{for(let i=0;i<_r.length;i++){try{_r[i](getInfo())
}catch{}}}
const s_=()=>{if(_Q&&typeof URL!=='undefined'&&isFn(URL.revokeObjectURL)){try{URL.revokeObjectURL(_Q)
}catch{}}
_Q=null}
const getInfo=()=>({hasMedia:!!(_z&&_Q),name:_z?_z.name:'',type:_z?_z.type:'',url:_Q,})
const i$=($J)=>{s_()
_z=$J||null
if(_z&&_z.blob&&typeof URL!=='undefined'&&isFn(URL.createObjectURL)){try{_Q=URL.createObjectURL(_z.blob)
}catch(err){_Q=null}}
$h()}
return{getInfo,subscribe(fn){if(typeof fn!=='function')return()=>{}
_r.push(fn)
return()=>{const idx=_r.indexOf(fn)
if(idx>=0)_r.splice(idx,1)}},async load(){try{const db=await d$()
await new Promise((resolve)=>{const req=db.transaction(_H,'readonly').objectStore(_H).get($S)
req.onsuccess=()=>{if(req.result&&req.result.blob)i$(req.result)
resolve()}
req.onerror=()=>resolve()})
}catch{}
return getInfo()},async saveFile(file){if(!file)throw new Error('No file provided')
const $J={blob:file,name:file.name||'wallpaper',type:file.type||''}
i$($J)
try{const db=await d$()
await new Promise((resolve)=>{const tx=db.transaction(_H,'readwrite')
tx.objectStore(_H).put($J,$S)
tx.oncomplete=tx.onerror=()=>resolve()})
}catch{}
return getInfo()},async clear(){i$(null)
try{const db=await d$()
await new Promise((resolve)=>{const tx=db.transaction(_H,'readwrite')
tx.objectStore(_H).delete($S)
tx.oncomplete=tx.onerror=()=>resolve()})
}catch{}
return getInfo()},destroy(){s_()
_z=null
_r.length=0},}}
function _aA(doc,mode,_G,seed,dark,animated,whaleOn,hooks){if(!doc||!doc.body||!doc.createElement||mode==='none')return()=>{}
const stale=doc.querySelectorAll?doc.querySelectorAll('['+$P+']'):[]
for(let i=0;i<stale.length;i++)if(stale[i]&&isFn(stale[i].remove))stale[i].remove()
const mk=(tag,cls,p)=>{const el=doc.createElement(tag)
if(cls)el.setAttribute('class',cls)
if(p)p.appendChild(el)
return el}
const _i=mk('div')
_i.setAttribute($P,mode)
_i.setAttribute('aria-hidden','true')
const $M=mode!=='custom'
let f$=null
if($M){if(mode==='liquid-sapphire'){const flow=mk('div','dss-wp-flow',_i)
;['a','b','c'].forEach((k)=>mk('div','dss-flow-orb dss-flow-'+k,flow))}
f$=_aB(doc,mk('canvas','dss-wp-canvas',_i),mode,seed,dark,animated,whaleOn!==false,hooks)
}else if(mode==='custom'&&_G&&_G.hasMedia&&_G.url){const _ak=String(_G.type||'').toLowerCase().startsWith('video/')
const el=mk(_ak?'video':'img','dss-wp-media',_i)
el.setAttribute('src',_G.url)
if(_ak){;['autoplay','loop','muted','playsinline'].forEach((a)=>el.setAttribute(a,''))
el.muted=true
}else el.setAttribute('alt','')}
mk('div','dss-wp-scrim',_i)
if(mode==='liquid-sapphire'){mk('div','dss-wp-grid',_i)
mk('div','dss-wp-probe',_i)
mk('div','dss-wp-sweep',_i)}
if(doc.body.firstChild)doc.body.insertBefore(_i,doc.body.firstChild)
else doc.body.appendChild(_i)
return()=>{if(f$)f$()
if(_i.parentNode&&_i.parentNode.removeChild)_i.parentNode.removeChild(_i)
else if(isFn(_i.remove))_i.remove()}}
const n_='"Segoe UI Variable Text", "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif',$8='"Cascadia Mono", "JetBrains Mono", "SF Mono", "Fira Code", Consolas, "Liberation Mono", Menlo, monospace',m_=['-apple-system','BlinkMacSystemFont','"SF Mono"','"Montserrat"','monospace','sans-serif']
function F$(doc,id){const host=doc&&(doc.head||doc.documentElement)
let el=doc&&doc.getElementById?doc.getElementById(id):null
if(!el&&doc&&doc.createElement){el=doc.createElement('style')
el.setAttribute('id',id)
el.setAttribute('data-plugin',_w)
el.setAttribute('type','text/css')}
const rm=()=>{if(el&&el.parentNode&&el.parentNode.removeChild)el.parentNode.removeChild(el)
else if(el&&isFn(el.remove))el.remove()}
return{set(css){if(!el||!host)return
if(!css){rm()
el.textContent=''
return}
if(isFn(host.appendChild))host.appendChild(el)
el.textContent=css},destroy:rm,}}
function g$(doc){try{const win=(doc&&doc.defaultView)||(typeof window!=='undefined'?window:null)
if(win&&isFn(win.getComputedStyle)&&doc.documentElement){const value=win.getComputedStyle(doc.documentElement).colorScheme
if(value==='dark'||value==='light')return value}
}catch{}
try{if(doc&&doc.body&&doc.body.getAttribute&&doc.body.getAttribute('data-ds-dark-theme')==='true'){return'dark'}
}catch{}
try{if(typeof matchMedia==='function'&&matchMedia('(prefers-color-scheme: dark)').matches)return'dark'
}catch{}
return'light'}
function _bL(doc,onChange){if(!doc||!doc.documentElement)return()=>{}
let last=g$(doc)
const fire=()=>{const now=g$(doc)
if(now===last)return
last=now
onChange(now)}
let _n=null
if(typeof MutationObserver!=='undefined'){_n=new MutationObserver(fire)
_n.observe(doc.documentElement,{attributes:true,attributeFilter:['style','data-ds-theme-source','class'],})
if(doc.body){_n.observe(doc.body,{attributes:true,attributeFilter:['style','data-ds-dark-theme','class'],})}}
let mql=null
const _al=()=>fire()
if(typeof matchMedia==='function'){try{mql=matchMedia('(prefers-color-scheme: dark)')
onEv(mql,'change',_al)
}catch(err){mql=null}}
return()=>{if(_n)_n.disconnect()
onEv(mql,'change',_al,1)}}
function K$(doc){const html=doc&&doc.documentElement
if(!html)return
const rect=(el)=>(el&&isFn(el.getBoundingClientRect)?el.getBoundingClientRect():null),N_=rect(qs(doc,'[data-dsh-center-col]')),D_=rect(qs(doc,'[data-rightbar-collapsed]'))
if(N_&&D_)sp(html,'--dss-right-offset',M_X(0,M_R(D_.right-N_.right))+14+'px')}
function _aF(doc){rp(doc&&doc.documentElement,'--dss-right-offset')}
function _aG(doc,onChange){if(!doc||!doc.documentElement)return()=>{}
let _n=null
const frame=qs(doc,'[data-rightbar-collapsed]')
if(typeof MutationObserver!=='undefined'&&frame){_n=new MutationObserver(onChange)
_n.observe(frame,{attributes:true,attributeFilter:['data-rightbar-collapsed','style','class']})}
let ro=null
if(typeof ResizeObserver!=='undefined'){ro=new ResizeObserver(onChange)
const main=qs(doc,'[data-dsh-center-col]')
if(frame)ro.observe(frame)
if(main)ro.observe(main)}
const win=doc.defaultView||(typeof window!=='undefined'?window:null)
onEv(win,'resize',onChange)
return()=>{if(_n)_n.disconnect()
if(ro)ro.disconnect()
onEv(win,'resize',onChange,1)}}
function _ba(value,stack,mono){if(!value)return null
if(value.indexOf('"Segoe UI Variable Text"')>=0||value.indexOf('"Cascadia Mono"')>=0)return null
let index=-1
for(let i=0;i<m_.length;i++){const at=value.indexOf(m_[i])
if(at>=0&&(index<0||at<index))index=at}
if(index<0)return null
const head=value.slice(0,index),tail=value.slice(index)
if(/^\s*"Montserrat"/.test(tail))return head+'"Montserrat", '+stack
const isMono=/SF Mono|JetBrains Mono|Courier|monospace/i.test(tail)
return head+(isMono?mono:stack)}
function _au(doc){const j$=new Map()
let active=false
const O_=()=>{const decl=doc&&doc.body&&doc.body.style
if(!decl||!isFn(decl.getPropertyValue))return
const names=[]
for(let i=0;i<decl.length;i++)names.push(decl[i])
for(let i=0;i<names.length;i++){const name=names[i]
if(!/^--(dsw-font|dsh-font-family|ds-font-family)/.test(name))continue
const raw=String(decl.getPropertyValue(name)).trim(),next=_ba(raw,n_,$8)
if(next&&next!==raw){j$.set(name,raw)
decl.setProperty(name,next)}}}
const z_=()=>{const decl=doc&&doc.body&&doc.body.style
if(decl&&isFn(decl.setProperty)){j$.forEach((raw,name)=>decl.setProperty(name,raw))}
j$.clear()}
let _n=null
if(typeof MutationObserver!=='undefined'&&doc&&doc.body){_n=new MutationObserver(()=>{if(!active)return
O_()})
_n.observe(doc.body,{attributes:true,attributeFilter:['style']})}
return{setEnabled(enabled){const next=!!(enabled)
if(next){active=true
O_()
}else{active=false
z_()}},destroy(){active=false
if(_n)_n.disconnect()
z_()},}}
function _av(doc){const win=typeof window!=='undefined'&&isFn(window.addEventListener)
?window
:doc&&doc.defaultView
?doc.defaultView
:null
const $e=new Set()
let enabled=false,_g=0,px=-9999,py=-9999
const _bD=(el)=>{rp(el,'--dss-mx')
rp(el,'--dss-my')
rp(el,'--dss-ma')}
const _bM=()=>{const html=doc&&doc.documentElement
rp(html,'--dss-gx')
rp(html,'--dss-gy')
rp(html,'--dss-ga')}
const P_=()=>{$e.forEach(_bD)
$e.clear()
_bM()}
const _bT=(x,y,r)=>{const dx=x<r.left?r.left-x:x>r.right?x-r.right:0
const dy=y<r.top?r.top-y:y>r.bottom?y-r.bottom:0
return Math.sqrt(dx*dx+dy*dy)}
const w_=()=>{_g=0
if(!enabled||!doc||!isFn(doc.querySelectorAll))return
const html=doc.documentElement
sp(html,'--dss-gx',M_R(px)+'px')
sp(html,'--dss-gy',M_R(py)+'px')
sp(html,'--dss-ga','1')
const radius=165,Z_=doc.querySelectorAll('[data-composer-card], .dss-dash, .dss-drawer')
for(let i=0;i<Z_.length;i++){const el=Z_[i]
if(!el||!isFn(el.getBoundingClientRect)||!el.style)continue
const r=el.getBoundingClientRect()
if(r.width<=0||r.height<=0)continue
const dist=_bT(px,py,r)
if(dist<=radius){sp(el,'--dss-mx',M_R(px-r.left)+'px')
sp(el,'--dss-my',M_R(py-r.top)+'px')
sp(el,'--dss-ma',M_X(0.12,1-dist/radius).toFixed(3))
$e.add(el)
}else if($e.has(el)){sp(el,'--dss-ma','0')}}}
const onMove=(event)=>{if(!enabled||!event)return
px=event.clientX
py=event.clientY
if(!_g){_g=rAF(w_)
if(!_g)w_()}}
const $G=()=>{px=-9999
py=-9999
sp(doc&&doc.documentElement,'--dss-ga','0')
$e.forEach((el)=>sp(el,'--dss-ma','0'))}
onEv(win,'pointermove',onMove,0,{passive:true})
onEv(win,'pointerleave',$G)
onEv(win,'blur',$G)
return{setEnabled(next){enabled=!!(next)
if(!enabled)P_()},destroy(){enabled=false
cAF(_g)
_g=0
onEv(win,'pointermove',onMove,1)
onEv(win,'pointerleave',$G,1)
onEv(win,'blur',$G,1)
P_()},}}
function readPhase(doc){return qs(doc,'[data-dsh-center-col] [data-streaming="true"]')?'out':qs(doc,'[data-composer-card][aria-busy="true"],[data-dsh-center-col][aria-busy="true"]')?'in':''}
function watchComposer(doc,fn){const input=(e)=>{const el=e.target
if(!el.closest)return
const card=el.closest('[data-composer-card]')||(e.type==='submit'&&qs(el,'[data-composer-card]'))
if(!card)return
if(e.type==='input')fn(card,false)
else if(e.type==='submit'||(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&!el.closest('button'))||(e.type==='click'&&el.closest('button:is([type="submit"],[aria-label*="发送"],[aria-label*="send" i],[aria-label*="submit" i]):not(:disabled)')))fn(card,true)}
const bind=rm=>{for(const e of['input','submit','keydown','click'])onEv(doc,e,input,rm,true)}
bind(0)
return()=>bind(1)}
function $D(value,min,max,_F){if(typeof value!=='number'||!isFinite(value))return _F
if(value<min||value>max)return _F
return value}
function _P(raw){const prefs=Object.assign({},_c)
if(raw&&typeof raw==='object'){const keys=oKeys(_c)
for(let i=0;i<keys.length;i++){const key=keys[i]
const value=raw[key]
if(typeof value===typeof _c[key])prefs[key]=value}}
if(!$B(prefs.theme))prefs.theme=_c.theme
if(_bu.indexOf(prefs.colorMode)<0)prefs.colorMode=_c.colorMode
if(!ACCENTS.some((a)=>a.id===prefs.accent))prefs.accent=_c.accent
if(D$.indexOf(prefs.corners)<0)prefs.corners=_c.corners
if(_aq.indexOf(prefs.motion)<0)prefs.motion=_c.motion
if(_ap.indexOf(prefs.wallpaper)<0)prefs.wallpaper=_c.wallpaper
prefs.surfaceIntensity=$D(prefs.surfaceIntensity,0,1,_c.surfaceIntensity)
prefs.wallpaperBlur=$D(prefs.wallpaperBlur,0,36,_c.wallpaperBlur)
prefs.wallpaperBrightness=$D(prefs.wallpaperBrightness,0.35,1.25,_c.wallpaperBrightness)
prefs.wallpaperScrim=$D(prefs.wallpaperScrim,0.15,0.95,_c.wallpaperScrim)
return prefs}
function _bx(_d){try{if(!_d||!isFn(_d.get))return null
const form=_d.get(_w)
if(!form||form.status==='unavailable')return null
const val=isFn(form.getValue)?form.getValue():form.value
return val&&typeof val==='object'?val:null
}catch(err){return null}}
function _bw(_d,prefs){try{if(!_d||!isFn(_d.get))return false
const form=_d.get(_w)
if(!form||form.status==='unavailable')return false
if(isFn(form.setValue)){form.setValue(prefs)
return true}
if(isFn(form.save)){form.save(prefs)
return true}
return false
}catch(err){return false}}
function _bN(_B,_d){let prefs=_P(null)
let _2='memory'
const _r=[]
const read=()=>{const Q_=_bx(_d)
if(Q_){prefs=_P(Q_)
_2='configForms'
return}
try{const raw=_B&&isFn(_B.getItem)?_B.getItem(E$):null
if(raw){prefs=_P(JSON.parse(raw))
_2='localStorage'
}else if(_B&&isFn(_B.setItem)){_2='localStorage'}
}catch(err){prefs=_P(null)}}
const write=()=>{const E_=_bw(_d,prefs)
if(E_)_2='configForms'
try{if(_B&&isFn(_B.setItem)){_B.setItem(E$,JSON.stringify(prefs))
if(!E_)_2='localStorage'}
}catch{}}
const $h=()=>{for(let i=0;i<_r.length;i++){try{_r[i](prefs)
}catch{}}}
read()
return{get(){return prefs},channel(){return _2},set(patch){if(!patch||typeof patch!=='object')return
const next=Object.assign({},prefs)
let v$=false
const keys=oKeys(patch)
for(let i=0;i<keys.length;i++){const key=keys[i]
if(!(key in _c))continue
const value=patch[key]
if(typeof value!==typeof _c[key])continue
if(next[key]===value)continue
next[key]=value
v$=true}
if(!v$)return
prefs=_P(next)
write()
$h()},reset(){prefs=_P(null)
write()
$h()},exportJson(){return JSON.stringify({schema:_w,version:VERSION,prefs},null,2)},importJson(s$){try{const _D=typeof s$==='string'?JSON.parse(s$):s$
if(!_D||typeof _D!=='object')return false
const _3=_D.prefs&&typeof _D.prefs==='object'?_D.prefs:_D
if(typeof _3!=='object')return false
const _bO=oKeys(_3).some((k)=>k in _c)
if(!_bO)return false
prefs=_P(_3)
write()
$h()
return true
}catch(err){return false}},subscribe(m$){if(typeof m$!=='function')return()=>{}
_r.push(m$)
return()=>{const idx=_r.indexOf(m$)
if(idx>=0)_r.splice(idx,1)}},}}
function _L(error){return error instanceof Error?error.message:String(error)}
function _q(ctx,name){if(!ctx)return undefined
try{if(isFn(ctx.get)){const value=ctx.get(name)
if(value!==void 0)return value}
}catch{}
try{return ctx[name]
}catch(err){return undefined}}
function _bE(ctx){try{const store=ctx&&ctx.reflect&&ctx.reflect.store
if(!store)return[]
return Reflect.ownKeys(store)
.map((key)=>String(key))
.sort()
}catch(err){return[]}}
function _o(report,name,ok,detail){report.checks.push({name,ok:!!(ok),detail:detail===void 0?'':String(detail)})}
function _az(_f,$z){const result={checked:false,hostCount:-1,unknownAlias:[],drifted:false}
if(!_f||!isFn(_f.exportInspectTokens))return result
try{const _5=_f.exportInspectTokens()
if(!isArr(_5))return result
result.checked=true
result.hostCount=_5.length
const k$=new Set()
for(let i=0;i<_5.length;i++){if(_5[i]&&typeof _5[i].name==='string')k$.add(_5[i].name)}
const _bP=Array.from(k$).some((n)=>n==='--dsw-alias-bg-base'||n==='--dsw-alias-label-primary')
if(!_bP)return result
for(let i=0;i<$z.length;i++){const key=$z[i]
if(key.indexOf('--dsw-alias-')===0&&!k$.has(key)){result.unknownAlias.push(key)}}
result.drifted=result.unknownAlias.length>0
}catch{}
return result}
function _ay(doc){const seen=new Set()
if(!doc)return{conflict:false,reasons:[]}
try{const html=doc.documentElement
const body=doc.body
if(html&&html.getAttribute){const legacy=html.getAttribute('data-dsh-skin')
if(legacy)seen.add('html[data-dsh-skin='+legacy+']')}
if(body&&body.getAttribute){const dsSkin=body.getAttribute('data-ds-skin')
if(dsSkin)seen.add('body[data-ds-skin='+dsSkin+']')}
if(doc.querySelectorAll){const styles=doc.querySelectorAll('style[data-plugin]')
for(let i=0;i<styles.length;i++){const _E=styles[i].getAttribute&&styles[i].getAttribute('data-plugin')
if(_E&&_E!==_w&&_E.indexOf('@deepseek-ai/')!==0&&/skin|theme|appearance/i.test(_E)){seen.add('style[data-plugin='+_E+']')}}}
}catch{}
const reasons=Array.from(seen)
return{conflict:reasons.length>0,reasons}}
function S$(svc,F_){if(!svc)return[]
for(let i=0;i<F_.length;i++){const k=F_[i]
try{const v=typeof svc[k]==='function'?svc[k]():svc[k]
if(isArr(v))return v
if(v&&typeof v==='object'){if(isArr(v.items))return v.items
if(isArr(v.list))return v.list
if(isArr(v.sessions))return v.sessions
if(isArr(v.workspaces))return v.workspaces
if(v instanceof Map)return Array.from(v.values())}
}catch{}}
return[]}
function _aX(text,_k){if(!text)return null
const s=String(text).trim(),rules=[[/(\d+)\s*(?:m|min|分钟)/i,6e4],[/(\d+)\s*(?:h|hr|小时)/i,36e5],[/(\d+)\s*(?:d|天)/i,864e5],[/(\d+)\s*(?:w|周)/i,6048e5],[/(\d+)\s*(?:mo|个月)/i,2592e6],]
for(let i=0;i<rules.length;i++){const m=s.match(rules[i][0])
if(m)return _k-Number(m[1])*rules[i][1]}
if(/刚刚|just now|今天|today/i.test(s))return _k
if(/昨天|yesterday/i.test(s))return _k-864e5
return null}
function G$(ctx,doc){const now=new Date()
const _k=now.getTime(),_W=86400*1000
const $K=(ts)=>{const d=new Date(ts)
return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
const _bs=_q(ctx,'sessions'),_bt=_q(ctx,'workspaces'),$7=S$(_bs,['getSessions','list','getSnapshot','snapshot','sessions','items']),l_=S$(_bt,['getWorkspaces','list','getSnapshot','snapshot','workspaces','items']),_R=[]
for(let i=0;i<$7.length;i++){const item=$7[i]
if(!item||typeof item!=='object')continue
const ts=item.updatedAt||item.lastActiveAt||item.createdAt||item.timestamp
if(typeof ts==='number'&&ts>1e12)_R.push(ts)
else if(typeof ts==='number'&&ts>1e9)_R.push(ts*1000)
else if(typeof ts==='string'){const _D=Date.parse(ts)
if(!isNaN(_D))_R.push(_D)}}
const _v=[]
for(let i=0;i<l_.length;i++){const w=l_[i]
const label=(w&&(w.name||w.title||w.label||w.path))||''
if(label&&_v.indexOf(String(label))<0)_v.push(String(label))}
let a$=$7.length
if(a$===0){const port=qs(doc,'[data-sidebar-scrollport]')
if(port&&port.querySelectorAll){const rows=port.querySelectorAll('[role="treeitem"], [data-slot="sidebar.session.row.leading"]')
if(rows.length>0){a$=rows.length
for(let i=0;i<rows.length;i++){const txt=rows[i].textContent||''
const ts=_aX(txt,_k)
if(ts)_R.push(ts)}}
if(_v.length===0){const _ac=port.querySelectorAll('[data-slot="sidebar.workspaces"] button, [data-slot="sidebar.workspaces"] [role="treeitem"]')
for(let i=0;i<_ac.length&&_v.length<12;i++){const line=String(_ac[i].textContent||'').trim().split('\n')[0].trim()
if(line&&line.length<=42&&_v.indexOf(line)<0)_v.push(line)}}}}
const _A=new Map()
let recent7d=0,recent30d=0
for(let i=0;i<_R.length;i++){const ts=_R[i]
const key=$K(ts)
_A.set(key,(_A.get(key)||0)+1)
if(_k-ts<=7*_W)recent7d++
if(_k-ts<=30*_W)recent30d++}
const _O=$K(_k)
try{const ls=typeof window!=='undefined'&&window.localStorage?window.localStorage:null
if(ls){const kAct='dsh-sapphire-skin:activity:v1'
const saved=JSON.parse(ls.getItem(kAct)||'{}')
if(saved&&typeof saved==='object'){if(!saved[_O]){saved[_O]=1
const keys=oKeys(saved).sort()
while(keys.length>180)delete saved[keys.shift()]
ls.setItem(kAct,JSON.stringify(saved))}
for(const dk of oKeys(saved)){const n=Number(saved[dk])||0
if(n>0)_A.set(dk,M_X(_A.get(dk)||0,n))}}}
}catch{}
if(!_A.has(_O))_A.set(_O,1)
let streak=0
for(let d0=0;d0<180;d0++){const k=$K(_k-d0*_W)
if((_A.get(k)||0)>0)streak++
else break}
const weeks=18,G_=weeks*7,_br=(now.getDay()+6)%7,_bq=_k+(6-_br)*_W,_bp=_bq-(G_-1)*_W,cells=[],months=[]
let n$=1,totalHits=0,R_=-3
for(let idx=0;idx<G_;idx++){const ts=_bp+idx*_W
const dtObj=new Date(ts),key=$K(ts),future=key>_O,count=future?0:_A.get(key)||0
if(count>n$)n$=count
totalHits+=count
const col=M_F(idx/7),dow=idx%7
if(dow===0){const m=dtObj.getMonth()+1
const prevM=idx>=7?new Date(ts-7*_W).getMonth()+1:0
if((col===0||m!==prevM)&&col-R_>=2){months.push({col,month:m})
R_=col}}
cells.push({date:key,count,dow,isToday:key===_O,future})}
for(let i=0;i<cells.length;i++){const c=cells[i].count
cells[i].level=c===0?0:M_N(4,M_X(1,Math.ceil((c/n$)*4)))}
return{sessions:M_X(a$,_R.length),workspaces:_v.length,workspaceNames:_v.slice(0,8),activeDays:_A.size,streak:M_X(streak,1),todayCount:_A.get(_O)||1,totalHits,recent7d:M_X(recent7d,1),recent30d:M_X(recent30d,recent7d,1),months,heatmap:cells,}}
function _aW(ctx,requireFn,doc,$z,report){const theme=_q(ctx,'theme')
_o(report,'theme.service',!!(theme),theme?'ctx.theme present':'ctx.theme missing')
if(theme){try{const snap=isFn(theme.getTheme)?theme.getTheme():undefined
_o(report,'theme.getTheme',!!(snap),snap?'snapshot ok':'no snapshot')
if(snap){report.themeSnapshot={preference:snap.preference,fontSize:snap.fontSize,activeId:snap.active&&snap.active.id,activeColorScheme:snap.active&&snap.active.colorScheme,themeIds:isArr(snap.themes)?snap.themes.map((item)=>item&&item.id):[],revision:snap.revision,}}
}catch(err){_o(report,'theme.getTheme',false,_L(err))}
try{const tokens=isFn(theme.exportInspectTokens)?theme.exportInspectTokens():undefined
const count=isArr(tokens)?tokens.length:-1
report.tokens=count
report.themeTokens=count
if(isArr(tokens)){report.themeTokenNames=tokens.slice(0,_at).map((tok)=>tok&&tok.name)}
_o(report,'theme.exportInspectTokens',count>=0,'tokens='+count)
}catch(err){_o(report,'theme.exportInspectTokens',false,_L(err))}
try{const dispose=isFn(theme.overrideTokens)?theme.overrideTokens(_an,{}):undefined
const ok=typeof dispose==='function'
if(ok)dispose()
_o(report,'theme.overrideTokens',ok,ok?'empty layer ok':'no disposer')
}catch(err){_o(report,'theme.overrideTokens',false,_L(err))}
_o(report,'theme.register',isFn(theme.register),'typeof register')
_o(report,'theme.setTheme',isFn(theme.setTheme),'typeof setTheme')
const o$=new Set()
try{const proto=Object.getPrototypeOf(theme)
if(proto&&proto!==Object.prototype){Object.getOwnPropertyNames(proto).forEach((n)=>o$.add(n))}
}catch{}
try{oKeys(theme).forEach((n)=>{if(typeof theme[n]==='function')o$.add(n)})
}catch{}
report.themeApi=Array.from(o$)
.filter((n)=>n!=='constructor')
.sort()}
const slots=_q(ctx,'slots')
_o(report,'slots.register',!!(slots)&&isFn(slots.register),'ctx.slots.register')
_o(report,'slots.inject',!!(slots)&&isFn(slots.inject),'ctx.slots.inject')
_o(report,'settings.configForms',!!(_q(ctx,'configForms')),'ctx.configForms')
for(let i=0;i<C$.length;i++){const s=C$[i]
report.services[s]=!!(_q(ctx,s))}
report.locale=!!(_q(ctx,'locale')||_q(ctx,'i18n'))
report.registry=_bE(ctx)
const modIds=['react','@deepseek-ai/dsh-client-ui-primitives']
for(let i=0;i<modIds.length;i++){const id=modIds[i]
try{const mod=requireFn(id)
_o(report,'require:'+id,!!(mod),'resolved')
}catch(err){_o(report,'require:'+id,false,_L(err))}}
report.drift=_az(theme,$z)
report.conflict=_ay(doc)}
function _ab(deps){const h=deps.createElement
const cn=(c)=>(c?c.replace(/(^| )/g,'$1dss-'):c),d=(c,...k)=>h('div',c?{className:cn(c)}:null,...k),b=(c,onClick,...k)=>h('button',{type:'button',className:cn(c),onClick},...k),gt=(label)=>d('group-title',label),sn=(t)=>h('span',null,t),opts=(t,...a)=>a.map((x)=>({id:x[0],label:t(x[1])})),sw=(prefs,setPrefs,t,lk,k,ex)=>h(_aM,{label:t(lk),checked:prefs[k],onChange:(v)=>setPrefs(Object.assign({[k]:v},ex))}),sl=(prefs,setPrefs,t,lk,k,disp,min,max,step)=>h(_aN,{label:t(lk),display:disp,min,max,step,value:prefs[k],onChange:(v)=>setPrefs({[k]:v})}),_a=deps.useState,_y=deps.useEffect,_l=deps.useRef,store=deps.store,media=deps.media,_8=deps.getDiagnostics,$i=deps.getStats,_7=deps.getComposerGeo,_X=deps.getLang,triggerWhale=deps.triggerWhale
function S_(){const[prefs,setPrefs]=_a(store.get())
_y(()=>store.subscribe(setPrefs),[])
return[prefs,store.set]}
function _bF(){const[info,setInfo]=_a(media.getInfo())
_y(()=>media.subscribe(setInfo),[])
return info}
function $W(props){const size=(props&&props.size)||16
return h('svg',{width:size,height:size,viewBox:'0 0 24 24',fill:'none','aria-hidden':'true'},h('polygon',{points:'7,2.5 17,2.5 21.5,8.5 12,21.5 2.5,8.5',stroke:'currentColor',strokeWidth:'1.7',strokeLinejoin:'round',fill:'currentColor',fillOpacity:'0.18',}),h('polyline',{points:'2.5,8.5 21.5,8.5',stroke:'currentColor',strokeWidth:'1.2',strokeOpacity:'0.75'}),h('polyline',{points:'7,2.5 9.2,8.5 12,21.5 14.8,8.5 17,2.5',stroke:'currentColor',strokeWidth:'1.2',strokeOpacity:'0.75',strokeLinejoin:'round',}))}
function p$(w,ht,vb,rects){return h('svg',{width:w,height:ht,viewBox:vb,shapeRendering:'crispEdges','aria-hidden':'true'},rects.map((r,i)=>h('rect',{key:i,x:r[0],y:r[1],width:r[2],height:r[3],fill:r[4]})))}
const $V=()=>
p$(78,57,'1 0 15 11',[[7,2,1,2,'#7DD3FC'],[6,1,1,1,'#BAE6FD'],[8,1,1,1,'#BAE6FD'],[3,5,8,6,'#2563EB'],[2,6,10,4,'#3B82F6'],[4,5,5,2,'#60A5FA'],[3,9,7,2,'#DBEAFE'],[12,7,2,2,'#2563EB'],[13,5,2,2,'#60A5FA'],[13,9,2,1,'#1D4ED8'],[4,7,1,1,'#081226'],[5,8,1,1,'#93C5FD'],])
const _aK=()=>
p$(42,42,'2 2 12 12',[[4,3,8,5,'#0EA5E9'],[3,5,10,4,'#38BDF8'],[5,4,4,2,'#BAE6FD'],[5,7,1,1,'#082F49'],[10,7,1,1,'#082F49'],[4,9,1,4,'#7DD3FC'],[7,9,2,5,'#38BDF8'],[11,9,1,4,'#7DD3FC'],])
const _aL=()=>
p$(36,46,'3 1 10 13',[[7,2,2,2,'#A5B4FC'],[5,4,6,3,'#6366F1'],[4,7,8,3,'#4F46E5'],[6,5,2,2,'#E0E7FF'],[5,10,6,2,'#4338CA'],[7,12,2,2,'#312E81'],[6,8,1,1,'#FFFFFF'],[9,8,1,1,'#FFFFFF'],])
function _aM(props){return d('row',h('span',{className:'dss-row-label'},props.label),h('button',{type:'button',role:'switch','aria-checked':String(!!(props.checked)),className:'dss-switch','data-on':String(!!(props.checked)),onClick:()=>props.onChange(!props.checked),},h('span',{className:'dss-switch-knob'})))}
function _aN(props){return d('slider-row',d('slider-head',sn(props.label),sn(props.display)),h('input',{type:'range',className:'dss-range',min:props.min,max:props.max,step:props.step,value:props.value,onChange:(e)=>props.onChange(Number(e.target.value)),}))}
function $m(props){return d('seg',props.options.map((opt)=>
h('button',{key:opt.id,type:'button',className:'dss-seg-btn','data-active':String(props.value===opt.id),onClick:()=>props.onChange(opt.id),},opt.label)))}
function _aP(props){const lang=props.lang
return d('theme-grid',THEMES.map((theme)=>
h('button',{key:theme.id,type:'button',className:'dss-theme-card','data-active':String(props.prefs.theme===theme.id),onClick:()=>props.setPrefs({theme:theme.id,colorMode:theme.tone,enabled:true}),},h('span',{className:'dss-swatch-orb',style:{background:'linear-gradient(135deg,'+theme.dark.surface2+' 0%,'+theme.dark.accentFill+' 58%,'+theme.light.canvas+' 100%)'},}),h('span',{className:'dss-theme-name'},theme.label[lang]||theme.label.zh))))}
function _aO(props){const lang=props.lang
return d('accent-row',ACCENTS.map((acc)=>
h('button',{key:acc.id,type:'button',className:'dss-accent-chip','data-active':String(props.prefs.accent===acc.id),onClick:()=>props.setPrefs({accent:acc.id}),},h('span',{className:'dss-dot',style:{background:acc.swatch}}),sn(acc.label[lang]||acc.label.zh))))}
function L$(props){const t=props.t
const prefs=props.prefs,setPrefs=props.setPrefs,_G=_bF(),b$=_l(null)
const[mediaMsg,x_]=_a('')
const _ca=opts(t,['none','wpNone'],['liquid-sapphire','wpLiquid'],['frost-caustic','wpFrost'],['aurora','wpAurora'],['starfield','wpStarfield'],['matrix-mist','wpMatrix'],['custom','wpCustom']),$M=prefs.wallpaper!=='none'&&prefs.wallpaper!=='custom'
const _bG=(event)=>{const file=event&&event.target&&event.target.files&&event.target.files[0]
if(!file)return
media
.saveFile(file)
.then(()=>{x_('')
setPrefs({wallpaper:'custom',enabled:true})})
.catch(()=>x_(t('mediaError')))}
const _bH=()=>{media.clear().then(()=>{if(prefs.wallpaper==='custom')setPrefs({wallpaper:'liquid-sapphire'})})}
return d('group',gt(t('sectionWallpaper')),h($m,{options:_ca,value:prefs.wallpaper,onChange:(id)=>setPrefs({wallpaper:id})}),$M?sw(prefs,setPrefs,t,'toggleWhaleBreach','whaleBreach'):null,$M&&prefs.motion==='full'?d('btn-row',b('btn btn-primary',()=>triggerWhale&&triggerWhale(),t(prefs.wallpaper==='frost-caustic'?'btnBreach':'btnWhaleBreach'))):null,prefs.wallpaper==='custom'
?d('btn-row',h('input',{ref:b$,type:'file',accept:'image/*,video/mp4,video/webm',className:'dss-file-input',onChange:_bG}),b('btn btn-primary',()=>b$.current&&b$.current.click(),t('uploadMedia')),_G.hasMedia?b('btn',_bH,t('clearMedia')):null)
:null,prefs.wallpaper==='custom'
?d('notice',mediaMsg||(_G.hasMedia?t('mediaLoaded')+' · '+_G.name:t('mediaEmpty')+' — '+t('mediaHint')))
:null,prefs.wallpaper!=='none'
?d('slider-row',sl(prefs,setPrefs,t,'labelScrim','wallpaperScrim',M_R(prefs.wallpaperScrim*100)+'%',0.15,0.95,0.01),prefs.wallpaper==='custom'?sl(prefs,setPrefs,t,'labelBlur','wallpaperBlur',M_R(prefs.wallpaperBlur)+'px',0,36,1):null,prefs.wallpaper==='custom'?sl(prefs,setPrefs,t,'labelBrightness','wallpaperBrightness',M_R(prefs.wallpaperBrightness*100)+'%',0.35,1.25,0.01):null)
:null)}
function _aJ(props){const{prefs,setPrefs,geo,lang,t}=props
const en=lang==='en'
const[tab,y$]=_a('overview')
const[_bh,b_]=_a(null)
const[$4,_bi]=_a(null)
const pad2=(n)=>(n<10?'0':'')+n
const _aj=()=>{const n=new Date()
return pad2(n.getHours())+':'+pad2(n.getMinutes())}
const[clock,_ce]=_a(_aj)
const ls=(k,v)=>{try{const s0=typeof window!=='undefined'&&window.localStorage
if(!s0)return v
if(arguments.length===1)return JSON.parse(s0.getItem(k)||'null')
s0.setItem(k,JSON.stringify(v))
}catch{}
return null}
const $5='dsh-sapphire-skin:todos:v1',$6='dsh-sapphire-skin:prompts:v1',defP=en
?[['Code Review','Review changes for bugs, edge cases, and concise fixes.'],['Explain Error','Explain root cause step by step and give a minimal fix.'],['Refactor Plan','Propose a clean refactoring plan before editing files.'],['Unit Tests','Write focused unit tests covering main paths and edge cases.'],]
:[['深度代码审查','审查这段代码的潜在 Bug、边界问题与性能隐患，给出精简建议。'],['定位报错原因','分析报错根因并给出最小可行修复方案。'],['重构设计方案','先分析模块结构并给出重构方案，确认后再动手修改。'],['补充单元测试','为当前功能补充覆盖主流程与边界的单元测试。'],]
const[todos,_cf]=_a(()=>(isArr(ls($5))?ls($5):[]))
const[c_,d_]=_a('')
const[_U,A_]=_a(()=>{const v=ls($6)
return isArr(v)&&v.length?v:defP.map((x,i)=>({id:'p'+i,title:x[0],text:x[1]}))})
const[e_,f_]=_a('')
const[$y,k_]=_a('')
const[$a,_bl]=_a(25)
const[$v,$w]=_a(1500)
const[_0,$x]=_a(false)
_y(()=>{const tm=setInterval(()=>_ce(_aj()),15000)
return()=>clearInterval(tm)
},[])
_y(()=>{if(!_0)return undefined
const tm=setInterval(()=>{$w((prev)=>(prev<=1?($x(false),0):prev-1))
},1000)
return()=>clearInterval(tm)
},[_0])
const i_=(m)=>{k_(m)
setTimeout(()=>k_(''),1800)}
const j_=(sec)=>pad2(M_F(sec/60))+':'+pad2(sec%60)
if(!prefs.enabled||!prefs.dashboard||!geo||!geo.isEmptyHome)return null
const stats=$i(),theme=$B(prefs.theme)||THEMES[0],_bU=theme.label[lang]||theme.label.zh
if(prefs.dashboardCollapsed){return h('div',{className:'dss-ui dss-dash-mini-wrap','data-dock':String(!!(prefs.dockVisible))},b('dash-mini',()=>setPrefs({dashboardCollapsed:false}),h($W,{size:14}),_0?h('span',{className:'dss-live-dot'}):null,sn(_0?j_($v):t('dashExpand'))))}
const _bk=()=>{const next=THEMES[(THEMES.findIndex((x)=>x.id===theme.id)+1)%THEMES.length]
setPrefs({theme:next.id,colorMode:next.tone,enabled:true})}
const $u=(next)=>{_cf(next)
ls($5,next)}
const g_=()=>{const txt=c_.trim()
if(!txt)return
$u([{id:Date.now(),text:txt.slice(0,80),done:false}].concat(todos).slice(0,40))
d_('')}
const cp=(txt)=>{if(typeof navigator!=='undefined'&&navigator.clipboard&&isFn(navigator.clipboard.writeText))navigator.clipboard.writeText(txt).catch(()=>{})}
const _bj=(text)=>{let ok=false
try{const card=qs(typeof document!=='undefined'?document:null,'[data-composer-card]')
const ta=qs(card,'textarea')
if(ta){const desc=typeof HTMLTextAreaElement!=='undefined'&&Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value')
if(desc&&isFn(desc.set))desc.set.call(ta,text)
else ta.value=text
if(typeof Event==='function')ta.dispatchEvent(new Event('input',{bubbles:true}))
if(isFn(ta.focus))ta.focus()
ok=true
}else{const ce=qs(card,'[contenteditable="true"]')
if(ce){ce.textContent=text
if(typeof Event==='function')ce.dispatchEvent(new Event('input',{bubbles:true}))
if(isFn(ce.focus))ce.focus()
ok=true}}
}catch{}
if(!ok)cp(text)
i_(ok?(en?'Inserted ✓':'已填入对话框 ✓'):en?'Copied ✓':'已复制 ✓')}
const h_=()=>{const txt=e_.trim()
if(!txt)return
const next=_U.concat([{id:'p'+Date.now(),title:txt.slice(0,14),text:txt.slice(0,240)}]).slice(0,12)
A_(next)
ls($6,next)
f_('')}
const _af=(i)=>(en?'MonTueWedThuFriSatSun'.slice(i*3,i*3+3):'周'+'一二三四五六日'[i]),monTxt=(m)=>(en?'JanFebMarAprMayJunJulAugSepOctNovDec'.slice((m-1)*3,m*3):m+'月'),$b=_bh||$4,_bm=$b
?$b.date+' '+_af($b.dow||0)+' · '+$b.count+(en?' acts':' 次活跃')+($b.isToday?(en?' (Today)':' (今天)'):'')
:(en?'18-Wk Activity · ':'近 18 周活跃 · ')+(stats.totalHits||1)+(en?' total':' 次')
const _bn=[['overview',t('dashTabOverview')],['todo',en?'Todo':'待办'],['focus',en?'Focus':'专注'],['prompts',en?'Prompts':'快捷词'],['more',en?'More':'更多'],],_bo=clamp(M_R((($a*60-$v)/($a*60))*100),0,100)
return h('div',{className:'dss-ui dss-dash-wrap',style:{left:geo.centerX+'px',bottom:geo.dashBottom+'px'}},h('div',{className:'dss-dash',style:geo.dashMaxHeight?{maxHeight:geo.dashMaxHeight+'px'}:null},d('dash-top',d('dash-pills',_bn.map((it)=>h('button',{key:it[0],type:'button',className:'dss-dash-pill','data-active':String(tab===it[0]),onClick:()=>y$(it[0])},it[1]))),d('dash-right',h('span',{className:'dss-tech-badge'},h('span',{className:'dss-live-dot'}),clock+' · '+(stats.streak||1)+(en?'d':'天')),h('button',{type:'button',className:'dss-icon-btn',title:t('dashCollapse'),'aria-label':t('dashCollapse'),onClick:()=>setPrefs({dashboardCollapsed:true})},'−'))),tab==='overview'
?d(null,d('dash-grid',[[t('dashSessions'),stats.sessions,t('dashSubLocal')],[t('dashWorkspaces'),stats.workspaces,t('dashSubLocal')],[en?'Streak':'连续活跃',(stats.streak||1)+(en?'d':'天'),en?'Local log':'本机连续记录'],[en?'Today':'今日活跃',stats.todayCount||1],[t('dashRecent30d'),stats.recent30d],[t('dashCurrentTheme'),_bU,en?'Click to switch':'点击快速切换',1],].map((it,i)=>
h('div',{key:i,className:'dss-stat'+(it[3]?' dss-stat-click':''),onClick:it[3]?_bk:null},d('stat-label',it[0]),d(it[3]?'dss-stat-val-sm':'dss-stat-val',String(it[1])),it[2]?d('stat-sub',it[2]):null))),d('heat-head',h('span',{className:'dss-heat-info'},_bm),h('span',{className:'dss-heat-legend'},sn(t('dashHeatmapLow')),[0,1,2,3,4].map((lv)=>h('span',{key:lv,className:'dss-heat-cell dss-heat-swatch','data-lv':String(lv)})),sn(t('dashHeatmapHigh')))),d('heat-cal',d('heat-months',(stats.months||[]).map((m)=>h('span',{key:m.col,className:'dss-heat-m',style:{gridColumn:m.col+1+' / span 2'}},monTxt(m.month)))),d('heat-body',d('heat-days',(en?['M','','W','','F','','']:['一','','三','','五','','']).map((lb,idx)=>h('span',{key:idx},lb))),d('heat-grid',stats.heatmap.map((cell)=>
h('div',{key:cell.date,className:'dss-heat-cell','data-lv':String(cell.level),'data-today':cell.isToday?'true':null,'data-future':cell.future?'true':null,'data-pin':$4&&$4.date===cell.date?'true':null,title:cell.future?'':cell.date+' '+_af(cell.dow||0)+' · '+cell.count,onMouseEnter:cell.future?null:()=>b_(cell),onMouseLeave:cell.future?null:()=>b_(null),onClick:cell.future?null:()=>_bi((p)=>(p&&p.date===cell.date?null:cell)),}))))))
:null,tab==='todo'
?d('hub-pane',d('hub-input-row',h('input',{type:'text',className:'dss-hub-input',placeholder:en?'Add a task + Enter...':'记一条待办，回车添加...',value:c_,onChange:(e)=>d_(e.target.value),onKeyDown:(e)=>e.key==='Enter'&&g_()}),b('btn btn-primary hub-add',g_,'+')),!todos.length
?d('notice',en?'No tasks yet · stored locally.':'暂无待办 · 仅存于本机浏览器')
:d('todo-list',todos.map((it)=>
h('div',{key:it.id,className:'dss-todo-item','data-done':String(!!(it.done))},b('todo-check',()=>$u(todos.map((x)=>(x.id===it.id?Object.assign({},x,{done:!x.done}):x))),it.done?'✓':''),h('span',{className:'dss-todo-txt'},it.text),b('todo-del',()=>$u(todos.filter((x)=>x.id!==it.id)),'×')))),todos.some((x)=>x.done)
?d('hub-foot',sn(todos.filter((x)=>!x.done).length+(en?' left':' 项待完成')),b('hub-link',()=>$u(todos.filter((x)=>!x.done)),en?'Clear done':'清空已完成'))
:null)
:null,tab==='focus'
?d('pomo',d('pomo-modes',[[25,en?'25m Focus':'25m 专注'],[5,en?'5m Break':'5m 短休'],[15,en?'15m Long':'15m 长休']].map((m)=>
h('button',{key:m[0],type:'button',className:'dss-dash-pill','data-active':String($a===m[0]),onClick:()=>($x(false),_bl(m[0]),$w(m[0]*60))},m[1]))),d('pomo-time',j_($v)),d('pomo-bar',h('div',{className:'dss-pomo-fill',style:{width:_bo+'%'}})),d('btn-row',b('btn btn-primary',()=>($v===0&&$w($a*60),$x(!_0)),_0?(en?'Pause':'暂停专注'):en?'Start Focus':'开始专注'),b('btn',()=>($x(false),$w($a*60)),en?'Reset':'重置')))
:null,tab==='prompts'
?d('hub-pane',d('hub-input-row',h('input',{type:'text',className:'dss-hub-input',placeholder:en?'Add prompt + Enter...':'添加常用快捷词，回车保存...',value:e_,onChange:(e)=>f_(e.target.value),onKeyDown:(e)=>e.key==='Enter'&&h_()}),b('btn btn-primary hub-add',h_,'+')),d('prompt-grid',_U.map((pr)=>
h('div',{key:pr.id,className:'dss-prompt-chip'},h('button',{type:'button',className:'dss-prompt-go',title:pr.text,onClick:()=>_bj(pr.text)},'✦ '+pr.title),_U.length>1?b('todo-del',()=>{const nx=_U.filter((x)=>x.id!==pr.id);A_(nx);ls($6,nx)},'×'):null))),$y?d('notice',$y):null)
:null,tab==='more'
?d('hub-pane',stats.workspaceNames.length>0
?d('ws-list',stats.workspaceNames.map((name)=>h('button',{key:name,type:'button',className:'dss-ws-item',title:name,onClick:()=>(cp(name),i_((en?'Copied: ':'已复制：')+name))},name)))
:d('notice',t('dashNoWorkspaces')),d('key-list',[[t('dashShortcutStudio'),'Alt + Shift + S'],[t('dashShortcutNew'),'Ctrl + N'],[t('dashShortcutRestore'),t('tabSystem')]].map((r,i)=>h('div',{key:i,className:'dss-key-row'},sn(r[0]),h('kbd',null,r[1])))),$y?d('notice',$y):null)
:null))}
function _aI({prefs,geo}){const ref=_l(null)
const ready=prefs.enabled&&prefs.ornaments&&geo&&geo.hasComposer
_y(()=>{const el=ref.current
if(!el||!ready||prefs.motion!=='full')return
let timer
const off=watchComposer(el.ownerDocument,(card,send)=>{if(!send&&el.dataset.beat==='send')return
el.dataset.beat=send?'send':'type'
clearTimeout(timer)
timer=setTimeout(()=>delete el.dataset.beat,send?1400:850)})
return()=>{clearTimeout(timer)
delete el.dataset.beat
off()}
},[ready,prefs.motion])
if(!ready)return null
const cr=geo.centerRect,w=geo.composerWidth,ht=geo.composerHeight,home=geo.isEmptyHome,room=geo.below,deep=home&&w>=300&&room>=86,ice='var(--o-hi)',blue='currentColor',lilac='var(--o-c3)',svg=(name,x,y,width,height,viewBox,...k)=>h('svg',{className:'dss-'+name,style:{left:x,top:y},width,height,viewBox,fill:'none',preserveAspectRatio:'none',},...k),g=(transform,...k)=>h('g',{transform},...k),line=(d,opacity=.5,stroke=blue,strokeWidth=.8,extra)=>
h('path',Object.assign({d,opacity,stroke,strokeWidth},extra))
const face=(d,fill,opacity=1)=>h('path',{d,fill,opacity}),grad=(id,x2,y2,...stops)=>h('linearGradient',{id,x2,y2},...stops.map(([offset,stopColor,stopOpacity])=>h('stop',{offset,stopColor,stopOpacity}))),silk='url(#dss-silk)',defs=h('defs',null,h('radialGradient',{id:'dss-aura'},h('stop',{stopColor:blue,stopOpacity:.28}),h('stop',{offset:1,stopColor:blue,stopOpacity:0})),grad('dss-silk',1,0,[0,blue,0],[.25,blue,.4],[.43,lilac,.55],[.6,ice,.95],[.74,blue,.63],[1,blue,0])),ray=(d,slow)=>line(d,0,ice,1.1,{pathLength:100,className:'dss-filigree-pulse'+(slow?' dss-pulse-2':'')})
const spill=(right,space)=>{const width=M_N(space-4,right?122:156)
if(width<48)return null
const d=right?'M0 75C34 74 62 65 122 21':'M-156 -79C-106 -21 -80 -6 0 14',y=deep?-91:-10
return svg('wing',right?w:-width,y,width,ht-y,(right?'0 ':'-156 ')+y+(right?' 122 ':' 156 ')+(ht-y),h('g',{className:'dss-facet-rail'},face(d+(right?'Q53 84 0 75':'Q-83 6 -156 -79'),silk,.15),line(d,.67,silk,.95),ray(d,right),right?line('M13 80Q68 73 110 94M30 72Q63 67 80 55',.36,silk):line('M-127 -18Q-77 -18 0 20M-89 -23Q-49 10 -9 11',.38,silk)))}
const corner=(x,y,r)=>svg('frame-corner',cr.x+x,cr.y+y,22,22,null,g('rotate('+r+' 11 11)',line('M2 16V6Q2 2 6 2H16'))),corners=cr&&cr.w>480&&cr.h>420
return h('div',{className:'dss-ui dss-ornament-layer',ref,'aria-hidden':true,'data-focused':geo.composerFocused,style:{left:geo.composerLeft,top:geo.composerTop,width:w,height:ht}},svg('light',0,0,0,0,null,defs),spill(false,geo.wingSpaceLeft),spill(true,geo.wingSpaceRight),deep?svg('underlight',0,ht,w,18,'-356 0 712 18',h('ellipse',{cx:-49,cy:0,rx:288,ry:18,fill:'url(#dss-aura)',opacity:.51}),line('M-320 1Q-196 22 -21 3M32 7Q145 -2 237 8',.44,silk,.72),line('M-96 5Q85 15 318 1',.31,silk,.65)):svg('crown',0,-6,w,6,'0 0 712 6',line('M24 6Q128 1 386 6',.47,silk)),corners&&home?corner(18,18,0):null,corners?corner(18,cr.h-40,-90):null,corners?corner(cr.w-40,52,90):null)}
function _aH(props){const prefs=props.prefs
const geo=props.geo,lang=props.lang||'zh',V$=_l([null,null,null]),W$=_l([null,null,null]),$Y=_l([null,null,null]),X$=_l([null,null]),Y$=_l(null),_u=_l(null),$o=_l({w:680,railMin:220,railMax:580,dragMinX:6,dragMaxX:580,dragMinY:-160,dragMaxY:4,animated:true,bridged:false}),$q=_l(null),_bf={idle:'待机呼吸休闲',walk:'开心小跑',drag:'被鼠标拖拽悬空反馈',tap1:'点击回应-开心跃动',tap2:'点击回应-元气挥手',nap:'原地小憩沉眠',}
const Z$=(()=>{try{if(typeof document==='undefined'||!document.baseURI)return''
const u=new URL(document.baseURI),m=u.pathname.match(/^(.*)\/[^/]*$/),pfx=m&&m[1]&&m[1]!=='/'?m[1]:''
return pfx+'/dsh-pet-7340/thumb/main/'
}catch(err){return''}
})()
const _bg=!!(Z$&&typeof window!=='undefined'&&window.location&&/^(https?|dsh-app|file):/.test(window.location.protocol||''))
const[_s,H_]=_a(_bg?'probing':'fallback')
const[$p,_be]=_a('idle')
const[_bc,_bd]=_a(0)
const[$0,_bb]=_a(['idle',''])
const _N=_l('idle'),$Z=_l(0),_I=_l(0)
const _C=(next)=>{if(_N.current===next)return
_N.current=next
_be(next)}
_y(()=>{if(_s==='fallback')return
const T_=$Z.current
if($0[T_]===$p)return
const back=T_===0?1:0
_bb((prev)=>(back===0?[$p,prev[1]]:[prev[0],$p]))
},[$p,_s])
const $1=lang==='en'?['Sapphire Ready ✦','Let us explore~','Hey, not the tail!']:['蓝宝石算力就绪 ✦','今天也要一起探索哦~','尾巴别乱摸啦!'],$f=[{id:'whale',role:'hero',comp:$V,msg:$1[0],grab:lang==='en'?'Whoa~ put me down!':'呀、别拎着晃啦~',spd:38,g:980,bnc:0.42,bobA:1.5,bobF:2.1,hopW:0,w:100,floatY:0},{id:'jelly',role:'pet',comp:_aK,msg:'Crystal Jelly 💎',grab:lang==='en'?'Floaty~':'轻点飘呀~',spd:46,g:620,bnc:0.56,bobA:3.4,bobF:2.1,hopW:0,w:46,floatY:-18,ox:-54},{id:'shard',role:'pet',comp:_aL,msg:'Star Shard ✦',grab:lang==='en'?'Sparkle!':'飞高高 ✦',spd:52,g:1180,bnc:0.52,bobA:2.0,bobF:3.1,hopW:4.5,w:40,floatY:0,ox:58},],active=!!(prefs.enabled&&prefs.companions&&geo&&geo.hasComposer),cw=M_X(240,(geo&&geo.composerWidth)||680),railMax=M_X(80,cw-112),railMin=geo&&geo.isEmptyHome?M_X(18,M_N(railMax-120,M_R(cw*0.48))):M_X(18,M_N(railMax-160,224))
$o.current={w:cw,railMin,railMax,dragMinX:6,dragMaxX:M_X(80,cw-60),dragMinY:-M_N(180,M_X(68,((geo&&geo.composerTop)||400)-140)),dragMaxY:4,animated:prefs.motion!=='off',bridged:_s==='ready',}
const $r=(idx,text,dur)=>{const p=_u.current&&_u.current[idx]
if(!p)return
p.tip=text
p.tipUntil=Date.now()+(dur||1500)
const el=$Y.current[idx]
if(el){el.textContent=text
el.style.display=text?'block':'none'}}
const _aR=(x,w)=>{const host=Y$.current
if(!host||typeof document==='undefined'||!document.createElement)return
const ring=document.createElement('span')
ring.className='dss-pet-ripple'
ring.style.left=M_R(x+(w||50)*0.5)+'px'
host.appendChild(ring)
setTimeout(()=>{if(ring.parentNode)ring.parentNode.removeChild(ring)
},600)}
const _aQ=(idx,p,_6,bridged)=>{const x$=V$.current[idx]
const _ag=W$.current[idx]
if(!x$||!_ag)return
const sp=$f[idx]
let bobY=sp.floatY||0
if(p.worry)bobY-=M_A(M_S(_6*12+idx*1.3))*10
else if(p.mode==='idle')bobY+=M_S(_6*sp.bobF+idx*2.1)*(idx===0&&bridged?0.6:sp.bobA)
else if(p.mode==='walk')bobY+=sp.hopW?-M_A(M_S(_6*9.5+idx))*sp.hopW:M_S(_6*6.5+idx)*(idx===0&&bridged?0.8:1.5)
x$.style.transform='translate3d('+p.x.toFixed(1)+'px,'+(p.y+bobY).toFixed(1)+'px,0)'
x$.setAttribute('data-dragging',p.mode==='drag'?'true':'false')
const sc=p.mode==='drag'?1.08:1
_ag.style.transform='scaleX('+p.facing+') rotate('+p.tilt.toFixed(1)+'deg) scale('+(p.sx*sc).toFixed(3)+','+(p.sy*sc).toFixed(3)+')'}
_y(()=>{if(!active)return undefined
const b0=$o.current
if(!_u.current){const hx=M_X(b0.railMin,b0.railMax-64)
const mkP=(x,wait)=>({x,y:0,vx:0,vy:0,sx:1,sy:1,tilt:0,facing:1,mode:'idle',targetX:x,wait:wait||0,idleSec:0,worry:false,worryCd:0,tip:'',tipUntil:0})
_u.current=[mkP(hx,3.4),mkP(M_X(b0.dragMinX,hx-54)),mkP(M_N(b0.dragMaxX,hx+58))]}
let _g=0,lastTs=0,_T=false
const step=(ts)=>{if(_T)return
if(typeof document!=='undefined'&&document.hidden){lastTs=0
_g=0
return}
const dt=lastTs?M_N(0.05,M_X(0.004,(ts-lastTs)/1000)):0.016
lastTs=ts
const _6=ts*0.001,_k=Date.now(),b=$o.current,list=_u.current,hero=list[0],_bQ=hero.mode==='drag'
for(let i=0;i<list.length;i++){const p=list[i]
const sp=$f[i],maxX=i===0?b.railMax:b.dragMaxX
p.sx+=(1-p.sx)*M_N(1,dt*14)
p.sy+=(1-p.sy)*M_N(1,dt*14)
if(p.mode!=='drag')p.tilt+=(0-p.tilt)*M_N(1,dt*10)
if(p.worryCd>0)p.worryCd-=dt
if(p.tip&&_k>p.tipUntil){p.tip=''
const el=$Y.current[i]
if(el)el.style.display='none'}
p.worry=false
if(p.mode==='drag'){p.x=clamp(p.x,b.dragMinX,maxX)
p.y=clamp(p.y,b.dragMinY,b.dragMaxY)
if(i===0)_C('drag')
}else if(p.mode==='fall'){p.vy+=sp.g*dt
p.x+=p.vx*dt
p.y+=p.vy*dt
if(p.x<b.dragMinX){p.x=b.dragMinX
p.vx=M_A(p.vx)*0.52
}else if(p.x>maxX){p.x=maxX
p.vx=-M_A(p.vx)*0.52}
if(p.y>=0){p.y=0
if(M_A(p.vy)>68){p.sx=1.22
p.sy=0.78
_aR(p.x,sp.w)
p.vy=-p.vy*sp.bnc
p.vx*=0.64
}else{p.vy=0
p.vx=0
p.sx=1.1
p.sy=0.9
if(i===0&&(p.x<b.railMin||p.x>b.railMax)){p.mode='walk'
p.targetX=clamp(p.x,b.railMin+8,b.railMax-8)
}else{p.mode='idle'
p.wait=3.2+M_D()*3.5
if(i===0&&_k>_I.current)_C('idle')}
if(i===0){for(let k=1;k<list.length;k++){if(list[k].mode!=='drag'&&list[k].mode!=='fall'){list[k].mode='fall'
list[k].vy=-125
list[k].vx=0}}}}}
}else if(b.animated){if(i===0){if(p.mode==='walk'){const dx=p.targetX-p.x
const dist=M_A(dx)
if(dist<=1.5){p.x=p.targetX
p.mode='idle'
p.wait=4.6+M_D()*4.2
p.idleSec=0
if(_k>_I.current)_C('idle')
}else{const dir=dx>0?1:-1
p.facing=dir
p.x=clamp(p.x+dir*M_N(dist,sp.spd*dt),b.dragMinX,b.railMax)
if(_k>_I.current)_C('walk')}
}else{p.x=clamp(p.x,b.railMin,b.railMax)
p.wait-=dt
p.idleSec+=dt
if(_k>_I.current){if(p.idleSec>13&&_N.current==='idle')_C('nap')
else if(p.idleSec<=13&&_N.current!=='idle')_C('idle')}
if(p.wait<=0&&_k>_I.current){const span=M_X(24,b.railMax-b.railMin)
const tx=b.railMin+M_D()*span
p.targetX=M_A(tx-p.x)<42?clamp(p.x+(p.x>b.railMin+span*0.5?-68:68),b.railMin,b.railMax):tx
p.mode='walk'
p.idleSec=0}}
}else{const anchorX=clamp(hero.x+sp.ox*hero.facing,b.dragMinX,b.dragMaxX)
const dx=anchorX-p.x,dist=M_A(dx)
if(_bQ){p.worry=true
p.mode='idle'
p.facing=hero.x>=p.x?1:-1
if(p.worryCd<=0){p.worryCd=2.6
$r(i,i===1?'!?':'✦!',1100)}
}else if(dist>8){const dir=dx>0?1:-1
p.facing=dir
p.mode='walk'
p.x=clamp(p.x+dir*M_N(dist,sp.spd*(dist>90?1.75:1)*dt),b.dragMinX,b.dragMaxX)
}else{p.mode='idle'
p.facing=hero.facing}}
}else{p.x=clamp(p.x,b.dragMinX,maxX)
p.y=0}
_aQ(i,p,_6,b.bridged)}
_g=rAF(step)}
const $j=()=>{if(!_T&&typeof document!=='undefined'&&!document.hidden&&!_g){lastTs=0
_g=rAF(step)}}
_g=rAF(step)
onEv(typeof document!=='undefined'?document:null,'visibilitychange',$j)
return()=>{_T=true
cAF(_g)
onEv(typeof document!=='undefined'?document:null,'visibilitychange',$j,1)}
},[active])
if(!active)return null
const Q$=(idx,e)=>{if(e&&e.button!==void 0&&e.button!==0)return
const p=_u.current&&_u.current[idx]
if(!p)return
if(e&&e.preventDefault)e.preventDefault()
if(e&&e.currentTarget&&isFn(e.currentTarget.setPointerCapture)&&e.pointerId!==void 0){try{e.currentTarget.setPointerCapture(e.pointerId)
}catch{}}
$q.current={idx,pid:e.pointerId,startClientX:e.clientX,startClientY:e.clientY,startX:p.x,startY:p.y,lastClientX:e.clientX,lastTs:Date.now(),vx:0,moved:false}
p.mode='drag'
p.vx=0
p.vy=0
p.sx=0.94
p.sy=1.08
if(idx===0){_I.current=0
_C('drag')}
$r(idx,$f[idx].grab,1300)}
const R$=(idx,e)=>{const d0=$q.current
if(!d0||d0.idx!==idx)return
const p=_u.current&&_u.current[idx]
if(!p)return
const b=$o.current,dx=e.clientX-d0.startClientX,dy=e.clientY-d0.startClientY
if(M_A(dx)>4||M_A(dy)>4)d0.moved=true
const now=Date.now(),dt=M_X(8,now-d0.lastTs)/1000,w$=(e.clientX-d0.lastClientX)/dt
d0.vx=d0.vx*0.55+w$*0.45
d0.lastClientX=e.clientX
d0.lastTs=now
p.x=clamp(d0.startX+dx,b.dragMinX,idx===0?b.railMax:b.dragMaxX)
p.y=clamp(d0.startY+dy,b.dragMinY,b.dragMaxY)
if(M_A(w$)>25)p.facing=w$>0?1:-1
p.tilt=clamp(d0.vx*0.032,-16,16)}
const $X=(idx,e)=>{const d0=$q.current
if(!d0||d0.idx!==idx)return
$q.current=null
if(e&&e.currentTarget&&isFn(e.currentTarget.releasePointerCapture)&&e.pointerId!==void 0){try{e.currentTarget.releasePointerCapture(e.pointerId)
}catch{}}
const p=_u.current&&_u.current[idx]
if(!p)return
if(!d0.moved){if(idx===0&&_s==='ready'){p.mode='idle'
p.y=0
p.sx=1.08
p.sy=0.92
_I.current=Date.now()+2600
_C(M_D()<0.5?'tap1':'tap2')
$r(0,$1[M_F(M_D()*$1.length)],1800)
}else{p.mode='fall'
p.vx=0
p.vy=-205
p.sx=0.86
p.sy=1.18
$r(idx,$f[idx].msg,1500)}
}else{p.mode='fall'
p.vx=clamp(d0.vx*0.42,-220,220)
p.vy=20}}
const _aS=(_m)=>{const vid=X$.current[_m]
if(vid&&isFn(vid.play)){try{const pr=vid.play()
if(pr&&isFn(pr.catch))pr.catch(()=>{})
}catch{}}
if(_s==='probing')H_('ready')
if($0[_m]===_N.current){$Z.current=_m
_bd(_m)}}
const _aT=(_m)=>{if(_s==='probing'&&_m===0)H_('fallback')}
const _aU=(_m)=>{if(_m===$Z.current&&(_N.current==='tap1'||_N.current==='tap2')){_I.current=0
_C('idle')}}
const _aV=()=>{if(_s==='fallback')return h($V,null)
const isOnce=(c)=>c==='tap1'||c==='tap2'
return h('span',{className:'dss-hero-stage'},_s==='probing'?h($V,null):null,[0,1].map((_m)=>{const t$=$0[_m]
const U_=t$&&_bf[t$]
if(!U_)return null
return h('video',{key:_m,ref:(el)=>{X$.current[_m]=el},className:'dss-hero-vid',src:Z$+encodeURIComponent(U_)+'.webm',muted:true,autoPlay:true,playsInline:true,loop:!isOnce(t$),style:{opacity:_s==='ready'&&_bc===_m?1:0},onLoadedData:()=>_aS(_m),onEnded:()=>_aU(_m),onError:()=>_aT(_m),})}))}
const $2=M_X(railMin,railMax-64),initX=[$2,M_X(6,$2-54),M_N(cw-60,$2+58)]
return h('div',{className:'dss-ui dss-companions',style:{left:geo.composerLeft+'px',top:geo.companionsTop+'px',width:cw+'px'},},h('div',{ref:Y$,style:{position:'absolute',inset:0,pointerEvents:'none'}}),$f.map((item,idx)=>
h('button',{key:item.id,ref:(el)=>{V$.current[idx]=el},type:'button',className:'dss-sprite-btn','data-pet':item.id,'data-role':item.role,'data-bridge':idx===0&&_s==='ready'?'dsh-pet':'native','data-dragging':'false','aria-label':item.msg,style:{transform:'translate3d('+initX[idx]+'px,0px,0)'},onPointerDown:(e)=>Q$(idx,e),onPointerMove:(e)=>R$(idx,e),onPointerUp:(e)=>$X(idx,e),onPointerCancel:(e)=>$X(idx,e),},h('span',{ref:(el)=>{$Y.current[idx]=el},className:'dss-sprite-tip',style:{display:'none'},}),h('span',{ref:(el)=>{W$.current[idx]=el},className:'dss-sprite-body',},idx===0?_aV():h(item.comp,null)))))}
function M$(props){const{prefs,setPrefs,lang,t}=props
return d('group',gt(t('sectionColorMode')),h($m,{options:opts(t,['dark','modeDark'],['light','modeLight'],['system','modeSystem']),value:prefs.colorMode,onChange:(id)=>setPrefs({colorMode:id})}),gt(t('sectionTheme')),h(_aP,{prefs,setPrefs,lang}),gt(t('sectionAccent')),h(_aO,{prefs,setPrefs,lang}),gt(t('sectionCorners')),h($m,{options:opts(t,['sharp','cornerSharp'],['balanced','cornerBalanced'],['soft','cornerSoft']),value:prefs.corners,onChange:(id)=>setPrefs({corners:id})}))}
function N$(props){const{prefs,setPrefs,t,alwaysExpand}=props
const u$=alwaysExpand||prefs.surface
return d('group',gt(t('sectionCraft')),sw(prefs,setPrefs,t,'toggleSurface','surface'),u$?sw(prefs,setPrefs,t,'toggleCaustic','causticEdge'):null,u$?sw(prefs,setPrefs,t,'togglePointerGlow','pointerGlow'):null,u$?sl(prefs,setPrefs,t,'labelSurfaceIntensity','surfaceIntensity',M_R(prefs.surfaceIntensity*100)+'%',0,1,0.02):null,sw(prefs,setPrefs,t,'toggleFont','font'),gt(t('sectionMotion')),h($m,{options:opts(t,['full','motionFull'],['subtle','motionSubtle'],['off','motionOff']),value:prefs.motion,onChange:(id)=>setPrefs({motion:id})}))}
function O$(props){const{prefs,setPrefs,t}=props
return d('group',gt(t('sectionWidgets')),sw(prefs,setPrefs,t,'toggleDashboard','dashboard',{dashboardCollapsed:false}),sw(prefs,setPrefs,t,'toggleCompanions','companions'),sw(prefs,setPrefs,t,'toggleOrnaments','ornaments'))}
function P$(props){const{prefs,setPrefs,t,inlineRestore,showStorageHint}=props
const[V_,$9]=_a('')
const l$=_l(null)
const _cd=()=>{const json=store.exportJson()
if(typeof navigator!=='undefined'&&navigator.clipboard&&isFn(navigator.clipboard.writeText)){navigator.clipboard.writeText(json).catch(()=>{})}
$9(t('copiedHint'))}
const _bI=(event)=>{const file=event&&event.target&&event.target.files&&event.target.files[0]
if(!file||!isFn(file.text))return
file.text().then((text)=>$9(store.importJson(text)?t('importedHint'):t('importError')),()=>$9(t('importError')))}
const _ah=prefs.enabled?b('btn btn-danger',()=>setPrefs({enabled:false}),t('restoreOfficial')):null
return d('group',gt(t('sectionSystem')),d('btn-row',b('btn',_cd,t('exportConfig')),h('input',{ref:l$,type:'file',accept:'application/json,.json',className:'dss-file-input',onChange:_bI}),b('btn',()=>l$.current&&l$.current.click(),t('importConfig')),b('btn',()=>store.reset(),t('resetDefaults')),inlineRestore?_ah:null),!inlineRestore?_ah:null,V_?d('notice',V_):null,showStorageHint&&store.channel()==='localStorage'?d('notice',t('statusStorageLocal')):null)}
function StudioOverlay(){const[prefs,setPrefs]=S_()
const[tab,y$]=_a('appearance')
const[geo,setGeo]=_a(()=>_7())
const lang=_X(),t=$U(lang),diag=_8()
_y(()=>{const update=()=>{const next=_7()
setGeo((prev)=>{const same='hasComposer isEmptyHome centerX dashBottom dashMaxHeight composerLeft composerWidth composerTop composerHeight wingSpaceLeft wingSpaceRight below composerFocused companionsLeft companionsTop'
.split(' ')
.every((k)=>prev[k]===next[k])
const a=prev.centerRect,b=next.centerRect,sameCr=a===b||(a&&b&&a.x===b.x&&a.y===b.y&&a.w===b.w&&a.h===b.h)
return same&&sameCr?prev:next})}
update()
const timer=setInterval(update,500),win=typeof window!=='undefined'?window:null,card=win&&qs(win.document,'[data-composer-card]'),ro=card&&win.ResizeObserver&&new win.ResizeObserver(update)
if(ro)ro.observe(card)
onEv(win,'resize',update)
onEv(win,'focusin',update)
onEv(win,'focusout',update)
return()=>{if(ro)ro.disconnect()
onEv(win,'focusin',update,1)
onEv(win,'focusout',update,1)
clearInterval(timer)
onEv(win,'resize',update,1)}
},[prefs.enabled,prefs.dashboard,prefs.dashboardCollapsed,geo.hasComposer,geo.isEmptyHome])
const tabs=opts(t,['appearance','tabAppearance'],['craft','tabCraft'],['ambient','tabAmbient'],['widgets','tabWidgets'],['system','tabSystem'])
return d(null,h(_aI,{prefs,geo}),h(_aJ,{prefs,setPrefs,geo,lang,t}),h(_aH,{prefs,geo,lang}),prefs.dockVisible
?d('ui',h('button',{type:'button',className:'dss-launcher','data-enabled':String(!!(prefs.enabled)),title:t('dockTooltip'),'aria-label':t('dockTooltip'),onClick:()=>setPrefs({dockOpen:!prefs.dockOpen}),},h($W,{size:16})),prefs.dockOpen
?h('div',{className:'dss-drawer',role:'region','aria-label':t('pluginTitle')},d('head',d('brand',h($W,{size:17}),d(null,d('brand-title',t('pluginTitle')),d('brand-sub','v'+VERSION+' · '+t('shortcutHint')))),h('button',{type:'button',className:'dss-icon-btn',title:t('dockClose'),'aria-label':t('dockClose'),onClick:()=>setPrefs({dockOpen:false})},'×')),diag&&diag.conflict&&diag.conflict.conflict
?h('div',{className:'dss-notice dss-warn',style:{marginBottom:'8px'}},t('statusConflict'))
:null,!prefs.enabled
?d('group',d('notice',t('officialModeHint')),b('btn btn-primary',()=>setPrefs({enabled:true}),t('reEnableSkin')))
:d(null,d('tabs',tabs.map((item)=>
h('button',{key:item.id,type:'button',className:'dss-tab','data-active':String(tab===item.id),onClick:()=>y$(item.id)},item.label))),tab==='appearance'?h(M$,{prefs,setPrefs,lang,t}):null,tab==='craft'?h(N$,{prefs,setPrefs,t,alwaysExpand:false}):null,tab==='ambient'?h(L$,{prefs,setPrefs,t}):null,tab==='widgets'?h(O$,{prefs,setPrefs,t}):null,tab==='system'?h(P$,{prefs,setPrefs,t,inlineRestore:false,showStorageHint:false}):null))
:null)
:null)}
function SettingsSection(){const[prefs,setPrefs]=S_()
const lang=_X(),t=$U(lang),diag=_8()
return d('ui settings',diag&&diag.conflict&&diag.conflict.conflict?d('notice warn',t('statusConflict')):null,diag&&diag.drift&&diag.drift.drifted?d('notice warn',t('statusDrift')):null,d('group',sw(prefs,setPrefs,t,'masterEnable','enabled'),sw(prefs,setPrefs,t,'toggleDock','dockVisible')),prefs.enabled
?d('settings',h(M$,{prefs,setPrefs,lang,t}),h(N$,{prefs,setPrefs,t,alwaysExpand:true}),h(L$,{prefs,setPrefs,t}),h(O$,{prefs,setPrefs,t}))
:d('group',d('notice',t('officialModeHint')),b('btn btn-primary',()=>setPrefs({enabled:true}),t('reEnableSkin'))),h(P$,{prefs,setPrefs,t,inlineRestore:true,showStorageHint:true}))}
return{StudioOverlay,SettingsSection}}
const warn=(m,e)=>console.warn('[dsh-sapphire-skin] '+m,e)
function _bJ(){const q$=[]
return{add(fn){if(typeof fn==='function')q$.push(fn)},run(){while(q$.length){const fn=q$.pop()
try{fn()
}catch(err){warn('cleanup failed',err)}}},}}
function _aZ(doc,el){if(!el)return 0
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
function _aY(doc,_e,W_){if(!_e||!W_)return null
const center=qs(doc,'[data-dsh-center-col]')
let node=_e.parentElement,_3=_e
for(let depth=0;depth<3&&node&&node!==center&&node!==doc.body;depth++){const r=isFn(node.getBoundingClientRect)?node.getBoundingClientRect():null
if(!r||r.height>360||r.width>W_.width+80)break
_3=node
node=node.parentElement}
return _3}
function _aw(doc){let _x=null
const $c=()=>{if(_x&&isFn(_x.removeAttribute))_x.removeAttribute($l)
_x=null
const html=doc&&doc.documentElement
if(html){if(isFn(html.removeAttribute))html.removeAttribute($R)
rp(html,'--dss-home-shift')}}
return{measure(shouldDockDashboard){const empty={hasComposer:false,isEmptyHome:false,centerX:0,dashBottom:0,dashMaxHeight:280,companionsLeft:0,companionsTop:0,}
const _e=qs(doc,'[data-composer-card]')
if(!_e||!isFn(_e.getBoundingClientRect)){$c()
return empty}
const win=doc.defaultView||(typeof window!=='undefined'?window:null),vh=(win&&win.innerHeight)||820,r0=_e.getBoundingClientRect()
if(!r0||r0.width<120||r0.height<40){$c()
return empty}
const X_=_x?_aZ(doc,_x):0,rawTop=r0.top-X_,I_=r0.bottom-X_,_bA=vh-I_,isEmptyHome=rawTop>=200&&_bA>=90,html=doc.documentElement
if(isEmptyHome&&shouldDockDashboard&&html){const u_=M_X(0,M_N(175,M_R(vh-96-I_)))
const block=_aY(doc,_e,r0)
if(_x&&_x!==block&&isFn(_x.removeAttribute)){_x.removeAttribute($l)}
if(block&&u_>16){if(isFn(block.setAttribute))block.setAttribute($l,'1')
if(isFn(html.setAttribute))html.setAttribute($R,'1')
sp(html,'--dss-home-shift',u_+'px')
_x=block
}else{$c()}
}else{$c()}
const _h=_e.getBoundingClientRect(),r$=qs(doc,'[data-dsh-center-col]'),cr=r$&&isFn(r$.getBoundingClientRect)?r$.getBoundingClientRect():null,sbEl=qs(doc,'[data-sidebar-scrollport]'),sb=sbEl&&isFn(sbEl.getBoundingClientRect)?sbEl.getBoundingClientRect():null,sbRight=sb&&sb.width>0&&sb.right<_h.left+40?M_R(sb.right):0,vw=(win&&win.innerWidth)||1280,leftEdge=cr?M_X(M_R(cr.left),sbRight):sbRight,centerRect=cr
?{x:leftEdge,y:M_R(cr.top),w:M_X(0,M_R(cr.right)-leftEdge),h:M_R(cr.height)}
:sbRight>0
?{x:sbRight,y:0,w:M_X(0,vw-sbRight),h:vh}
:null
const wingSpaceLeft=centerRect?M_R(_h.left-centerRect.x):M_R(_h.left),wingSpaceRight=cr?M_R(cr.right-_h.right):M_R(vw-_h.right)
let composerFocused=false
try{const ae=doc.activeElement
if(ae&&isFn(_e.contains)&&_e.contains(ae))composerFocused=true
}catch{}
const o_=88,dashMaxHeight=M_X(150,M_R(_h.top-o_-72))
return{hasComposer:true,isEmptyHome,centerX:M_R(_h.left+_h.width/2),dashBottom:M_R(vh-_h.top+o_),dashMaxHeight,composerLeft:M_R(_h.left),composerRight:M_R(_h.right),composerWidth:M_R(_h.width),composerTop:M_R(_h.top),composerHeight:M_R(_h.height),below:M_F(M_N(vh,cr?cr.bottom:vh)-_h.bottom),wingSpaceLeft,wingSpaceRight,composerFocused,centerRect,companionsLeft:M_R(_h.right-102),companionsTop:M_R(_h.top-102),}},destroy:$c,}}
function _bR(){return(requireFn)=>{const module={exports:{}}
let _9=null,$t=null,a_=null
function c$(){if(!$t)return
try{$t()
}catch(err){warn('layer dispose failed',err)}
$t=null}
function _bV(_S){const $H=_q(a_,'theme')
if(!$H||!isFn($H.overrideTokens))return false
c$()
try{const dispose=$H.overrideTokens(_ao,_S)
$t=typeof dispose==='function'?dispose:null
return true
}catch(err){warn('overrideTokens failed',err)
return false}}
function T$(_f,mode){if(!_f||!isFn(_f.setTheme))return
if(mode!=='dark'&&mode!=='light'&&mode!=='system')return
try{const snap=isFn(_f.getTheme)?_f.getTheme():null
const _ad=snap&&snap.preference,_cb=snap&&snap.active&&snap.active.id
if(mode==='system'&&_ad==='system')return
if(mode!=='system'&&_ad===mode&&_cb===mode)return
_f.setTheme(mode)
}catch{}}
function _bW(ctx,deps,_b){let react=null
try{react=requireFn('react')
}catch(err){warn('react unavailable:',_L(err))
return false}
if(!react||!isFn(react.createElement)||!isFn(react.useState)){return false}
const slots=_q(ctx,'slots')
if(!slots||!isFn(slots.inject)||!isFn(slots.register)){return false}
let ui=null
try{ui=_ab({createElement:react.createElement,useState:react.useState,useEffect:react.useEffect,useRef:react.useRef,store:deps.store,media:deps.media,getDiagnostics:deps.getDiagnostics,getStats:deps.getStats,getComposerGeo:deps.getComposerGeo,getLang:deps.getLang,triggerWhale:deps.triggerWhale,})
}catch(err){warn('createUi failed:',_L(err))
return false}
try{const d1=slots.inject('shell.overlay',function*(){yield slots.register({name:'shell.overlay',id:_w+'-studio',order:1100},ui.StudioOverlay)})
if(typeof d1==='function')_b.add(d1)
const d2=slots.inject('settings.section',function*(){yield slots.register({name:'settings.section',id:_w+'-settings',order:40,label:()=>$U(deps.getLang())('pluginTitle'),inject:()=>({}),},ui.SettingsSection)})
if(typeof d2==='function')_b.add(d2)
}catch(err){warn('slots registration failed:',_L(err))
return false}
return true}
function apply(ctx){if(_9){try{_9()
}catch(err){warn('previous teardown failed',err)}}
const _b=_bJ(),report={id:_w,version:VERSION,loadedAt:new Date().toISOString(),checks:[],services:{},registry:[],tokens:-1,locale:false,themeApi:[],themeTokens:-1,themeTokenNames:[],themeSnapshot:null,theme:_c.theme,colorMode:_c.colorMode,accent:_c.accent,corners:_c.corners,enabled:_c.enabled,layer:false,layerTokens:0,scheme:'dark',ui:false,prefs:null,drift:null,conflict:null,}
const $g=()=>{_b.run()
if(_9===$g)_9=null}
_9=$g
a_=ctx
if(ctx&&isFn(ctx.effect)){ctx.effect(()=>$g,_w+': teardown')}
const doc=typeof document==='undefined'?null:document,win=typeof window!=='undefined'?window:null,_B=win&&win.localStorage?win.localStorage:null,_d=_q(ctx,'configForms'),_f=_q(ctx,'theme')
const $n=(()=>{try{const snap=_f&&isFn(_f.getTheme)?_f.getTheme():null
return(snap&&snap.preference)||null
}catch(err){return null}
})()
const store=_bN(_B,_d),media=_ax(),_Z=doc?F$(doc,_ar):null,$s=doc?F$(doc,_as):null,_Y=doc?_au(doc):null,_p=doc?_av(doc):null,$3=_aw(doc),root=doc&&doc.documentElement
let _t=null,sceneKey
const $L={triggerWhale:null}
const triggerWhale=()=>{if(isFn($L.triggerWhale)){$L.triggerWhale()
return true}
return false}
let scheme=doc?g$(doc):'dark',reducedMotion=false
try{reducedMotion=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches
}catch(err){reducedMotion=false}
_b.add(()=>{if($n&&_f&&isFn(_f.setTheme)){try{_f.setTheme($n)
}catch{}}})
_b.add(()=>c$())
_b.add(()=>{if(_t){_t()
_t=null}})
_b.add(()=>media.destroy())
_b.add(()=>{if(_Y)_Y.destroy()})
_b.add(()=>{if(_p)_p.destroy()})
_b.add(()=>$3.destroy())
_b.add(()=>{if(_Z)_Z.destroy()
if($s)$s.destroy()})
_b.add(()=>{if(doc)_aF(doc)})
const U$=()=>{if(root&&isFn(root.removeAttribute)){;[h$,B$,z$,A$,$O,$Q,$k].forEach((a)=>root.removeAttribute(a))}}
_b.add(U$)
const render=()=>{const prefs=store.get()
const theme=$B(prefs.theme)||THEMES[0]
if(prefs.enabled){T$(_f,prefs.colorMode)
}else if($n){T$(_f,$n)}
const _M=prefs.enabled&&(prefs.colorMode==='dark'||prefs.colorMode==='light')?prefs.colorMode:scheme,_J=prefs.enabled&&prefs.wallpaper!=='none',_S=H$(theme,{accent:prefs.accent,wallpaperActive:_J,scrim:prefs.wallpaperScrim,})
report.enabled=prefs.enabled
report.theme=theme.id
report.colorMode=prefs.colorMode
report.accent=prefs.accent
report.corners=prefs.corners
report.scheme=_M
report.prefs=Object.assign({},prefs)
report.layerTokens=oKeys(_S).length
if($s){$s.set(_aD({theme,scheme:_M,prefs,reducedMotion}))}
if(!prefs.enabled){c$()
report.layer=false
if(_Z)_Z.set('')
if(_t){_t()
_t=null}
if(_Y)_Y.setEnabled(false)
if(_p)_p.setEnabled(false)
$3.destroy()
U$()
return}
if(root&&isFn(root.setAttribute)){const sa=(k,v)=>{if(v)root.setAttribute(k,v)
else if(isFn(root.removeAttribute))root.removeAttribute(k)}
sa(h$,VERSION)
sa(B$,_M)
sa(z$,prefs.corners)
sa(A$,reducedMotion?'off':prefs.motion)
sa($O,_J?prefs.wallpaper:null)
sa($Q,prefs.causticEdge?'on':null)
sa($k,prefs.surface&&prefs.pointerGlow&&!reducedMotion?'on':null)}
report.layer=_bV(_S)
if(_Z){_Z.set(_aC({theme,scheme:_M,prefs,reducedMotion}))}
const animated=!reducedMotion&&prefs.motion==='full',key=[prefs.wallpaper,prefs.theme,prefs.accent,_M,animated,prefs.whaleBreach].join('/')
if(!_J||prefs.wallpaper==='custom'||!_t||sceneKey!==key){if(_t)_t()
_t=null
sceneKey=key
if(doc&&_J){const seed=resolveSeed(theme,_M,prefs.accent)
_t=_aA(doc,prefs.wallpaper,media.getInfo(),seed,_M==='dark',animated,prefs.whaleBreach,$L)}}
if(_Y)_Y.setEnabled(!!(prefs.font))
if(_p)_p.setEnabled(!!(prefs.surface&&prefs.pointerGlow&&!reducedMotion))
if(doc)K$(doc)}
const rerender=()=>{try{render()
}catch(err){warn('render failed',err)}}
_b.add(store.subscribe(rerender))
_b.add(media.subscribe(rerender))
if(doc){_b.add(_bL(doc,(next)=>{scheme=next
rerender()}))
_b.add(_aG(doc,()=>K$(doc)))}
if(win){const $N=(event)=>{if(!event||!event.altKey||!event.shiftKey)return
if(String(event.key||'').toLowerCase()!=='s')return
if(isFn(event.preventDefault))event.preventDefault()
const cur=store.get()
store.set({dockVisible:true,dockOpen:!cur.dockOpen})}
onEv(win,'keydown',$N)
_b.add(()=>onEv(win,'keydown',$N,1))}
media.load().then(()=>{if(store.get().wallpaper==='custom')rerender()})
rerender()
const _bz=H$(THEMES[0],{accent:'auto',wallpaperActive:false,scrim:0.82})
_aW(ctx,requireFn,doc,oKeys(_bz),report)
report.ui=_bW(ctx,{store,media,getDiagnostics:()=>({drift:report.drift,conflict:report.conflict}),getStats:()=>G$(ctx,doc),getComposerGeo:()=>{const p=store.get()
return $3.measure(!!(p.enabled&&p.dashboard&&!p.dashboardCollapsed))},getLang:()=>_bB(ctx,doc),triggerWhale,},_b)
_o(report,'ui.slots',report.ui,report.ui?'studio + settings registered':'ui unavailable')
if(win){win[$A]=report
_b.add(()=>{if(win[$A]===report)delete win[$A]})
win[Y_]={id:_w,version:VERSION,themes:THEMES.map((item)=>({id:item.id,tone:item.tone,label:item.label})),accents:ACCENTS.map((item)=>({id:item.id,label:item.label,swatch:item.swatch})),corners:D$.slice(),prefs:()=>store.get(),setPrefs:store.set,reset:store.reset,restoreOfficial:()=>store.set({enabled:false}),enable:()=>store.set({enabled:true}),getTheme:()=>store.get().theme,setTheme:(id)=>{const t=$B(id)
if(!t)return false
store.set({theme:id,colorMode:t.tone,enabled:true})
return true},exportPreset:()=>store.exportJson(),importPreset:(raw)=>store.importJson(raw),stats:()=>G$(ctx,doc),contrastRatio,resolveSeed,rerender,triggerWhale,oceanStats:()=>$L.stats||null,report:()=>win[$A],}
_b.add(()=>{delete win[Y_]})}
return report}
module.exports={name:_w,inject:_bv,apply}
return module.exports}}
window.__ModuleLoader__.load({id:'dsh-sapphire-skin',factory:_bR(),})
})()
