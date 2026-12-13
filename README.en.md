<div align="center">

<img src="./assets/icon.svg" alt="dsh-sapphire-skin" width="88" height="88" />

# dsh-sapphire-skin

**Sapphire Optical UI Theme Suite for DeepSeek Harness (DSH) Desktop & Web**

**English** · [简体中文](./README.md) · [Local Dev Guide](./docs/dev-install.md)

![License: MIT](https://img.shields.io/badge/license-MIT-2563EB.svg)
![Zero Runtime Dependencies](https://img.shields.io/badge/runtime%20deps-0-0EA5E9.svg)
![DSH Desktop & Web](https://img.shields.io/badge/DSH-Desktop%20%26%20Web-1D4ED8.svg)
![Bundle < 120 KB](https://img.shields.io/badge/bundle-115%20KB-38BDF8.svg)

</div>

> Transform DeepSeek Harness into a crisp, translucent sapphire optical workspace in seconds — built natively on DSH's official Cordis + Theme + Slots extension points with **zero host patching, zero CDP injection, zero runtime third-party dependencies, instant one-click restore, and zero-residue teardown**.

---

## Highlights

### 1. Abyssal Ocean Engine & Whale Encounters (WebGL2 + Canvas)
- **5 Deep-Sea Ambient Presets + Clean Mode**: **Liquid Sapphire (default)**, **Pelagic**, **Hadal**, **Bioluminescence**, and **Neural Abyss** (preserving all existing preference IDs).
- **Autonomous Whale Encounters & Manual Trigger**: In full motion mode, whales cruise periodically across the backdrop; select **Pelagic** and click **Whale breach** (or **Call whale** in other scenes) to trigger an encounter on demand, or toggle autonomous visits off independently.
- **Non-Intrusive Composer Reactivity**: Typing gently draws marine snow toward the composer; pressing Enter or submitting emits a sonar pulse, with extra detection echoes when the host exposes busy/streaming state attributes (**never reads message content**).
- **Refresh-Aware & Low Overhead**: Dual-layer WebGL2 lighting + Canvas foreground with seamless Canvas fallback, wall-clock frame pacing synced to display refresh, auto-pause when hidden, and static framing under `prefers-reduced-motion`. Try the [local ocean preview](./scripts/preview-ocean.html) or run `window.__dshSapphireSkin.oceanStats()` in DevTools.
- **Local Wallpaper Studio**: Import local images (`PNG / JPG / WebP`) or videos (`MP4 / WebM`), persisted strictly in browser `IndexedDB` (never uploaded), with Blur, Brightness, and Conversation Scrim sliders.

### 2. Four Original Sapphire Palettes × Five Accents × Three Corner Tiers
| Theme | Default Tone | Aesthetic Character |
| --- | --- | --- |
| **Sapphire Abyss** | Dark | Deep midnight indigo canvas with royal sapphire specular rim |
| **Cobalt Slate** | Dark | Low-saturation cool mineral slate tuned for long coding sessions |
| **Crystal Porcelain** | Light | Multi-step cool porcelain surfaces that avoid harsh flat white |
| **Glacier Mist** | Light | Soft icy blue-grey canvas crafted for bright daylight rooms |

- **Dual-Mode Tokens & WCAG 2.1 Gates**: Every overridden token ships with complete `{ light, dark }` pairs following DSH's Midnight Dark / Crystal Light / System preference. All `4 themes × 2 schemes × 5 accents` pass automated **WCAG 2.1 contrast gates**.
- **5 Accent Tones**: Theme Auto / Royal Sapphire / Glacier Cyan / Amethyst Indigo / Titanium Mono.
- **3 Corner Geometries**: Sharp / Balanced / Soft — unified across composer, code blocks, cards, sidebar, and overlays.

### 3. Gem-Translucent Glass, 60fps Pointer Edge Glow & Abyssal Refraction
- **Multi-Layer Sapphire Glass**: Specular top highlights (`inset 0 1px 0`), hairline borders, refined code blocks & tactile `kbd` keycaps, active sidebar accent bar, and restrained `backdrop-filter` overlays (toggleable anytime).
- **Caustic Top Edge & Pointer Edge Glow**: 1.5px sapphire-to-cyan refractive hairline along the composer top edge, plus rAF-throttled 1.5px pointer-tracking edge blades across the composer, command hub, and studio drawer.
- **Abyssal Refraction**: Asymmetric optical light rails flanking the composer with a subtle underlight on the home screen; typing or sending triggers a fleeting glint without ever blocking clicks. [Local refraction preview](./scripts/preview-heart.html)
- **Strict Performance Discipline**: Fluid / Subtle / Off motion tiers respecting `prefers-reduced-motion`; zero `!important`, zero `:has()`, zero full-tree `#root` `MutationObserver`.

### 4. 5-Tab Sapphire Command Hub & Interactive Companions
- **5-Tab Empty-Home Command Hub** (`Overview / Todo / Focus / Prompts / More`): Floats cleanly above the composer on new-session pages, hides automatically during active chats, and collapses into a **top-right "Show Overview" pill docked beside the sapphire studio launcher** (never colliding with the left sidebar logo or centered title):
  - **Overview**: Live `HH:MM` clock, active streak badge, click-to-cycle theme card, and a calendar-aligned **18-week Sapphire Activity Heatmap** with month ruler, weekday ruler (Mon–Sun), today highlight ring, and instant hover/click date details (stored locally in `localStorage`).
  - **Todo**: Enter-to-add local checklist with toggle, delete, and clear-completed actions.
  - **Focus (Sapphire Pomodoro)**: `25m / 5m / 15m` modes with progress bar; continues counting down while collapsed and displays live remaining time inside the top-right pill.
  - **Prompts**: 4 built-in bilingual presets + custom prompt CRUD; one-click inserts directly into the composer (gracefully falls back to clipboard copy).
  - **More**: Click-to-copy workspace list and keyboard shortcuts reference.
- **Interactive Composer Hero + Mini Sapphire Followers**:
  - Autonomous patrol, fenced dragging (≤ 180px above composer), gravity bounce, and sapphire landing ripples.
  - **Optional `dsh-pet` Bridge**: If [PC2005-cloud/dsh-pet](https://github.com/PC2005-cloud/dsh-pet) is installed locally in DSH, the composer hero dynamically streams its local transparent action clips (idle, walk, drag, tap, nap) while Crystal Jelly & Star Shard escort as mini guardian pets; otherwise falls back to the original Sapphire Pixel Whale.

### 5. Top-Right Native-Aligned Studio Launcher & Built-In Safeguards
- **Top-Right Quick Button**: Collapsed by default into a `28×28` sapphire facet icon aligned with DSH's top-right toolbar buttons. Click or press **`Alt+Shift+S`** to open the 5-tab Studio Drawer (Theme / Optics / Ambient / Studio / System) with automatic right-sidebar offset tracking.
- **Native Settings Integration**: Registers under DSH Settings → *Sapphire Optical Studio* with automatic Chinese/English locale detection.
- **Instant Restore & Diagnostics**: One-click restore to official DSH appearance and prior color-mode preference, JSON preset import/export, fail-soft host token drift detection, and third-party skin conflict alerts.

---

## Installation

> **Note**: When managing the `desktop` profile, always use the `dsh` CLI bundled with DSH Desktop (Windows default: `%LOCALAPPDATA%\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd`).

### GitHub (Recommended)

Prebuilt `lib/client.js` is committed directly with no `prepare` script, so pnpm will not block installation:

```powershell
$dsh = "$env:LOCALAPPDATA\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd"

# DSH Desktop
& $dsh plugin --profile desktop add github:itachi456-glit/dsh-sapphire-skin

# DSH Web (shares the exact same client bundle)
& $dsh plugin --profile web add github:itachi456-glit/dsh-sapphire-skin
```

### npm

```powershell
& $dsh plugin --profile desktop add dsh-sapphire-skin
```

### Local Development (`link:`)

```powershell
& $dsh plugin --profile desktop add link:D:/skins
```

Enable `dsh-sapphire-skin` in DSH's Plugins view (or add `"dsh-sapphire-skin"` to `dsh.profile.bundles`) and restart DSH Desktop.

---

## Updating

Updates preserve all local preferences, todos, custom prompts, activity history, and local wallpapers. Run the command matching your install method and **restart DSH**:

```powershell
$dsh = "$env:LOCALAPPDATA\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd"

# GitHub install (pull latest main)
& $dsh plugin --profile desktop add github:itachi456-glit/dsh-sapphire-skin

# npm / Plugin Market install
& $dsh plugin --profile desktop add dsh-sapphire-skin@latest
```

> For `link:` installs, run `git pull` in your clone and restart DSH Desktop.

---

## Restore & Uninstall

- **Instant Restore**: Click the top-right sapphire button (or press `Alt+Shift+S`) → **System** → **Restore Official Look**.
- **Uninstall**: Disable the plugin (all DOM nodes, stylesheets, root attributes, CSS custom properties, slots, animation loops, and listeners are cleaned up via `ctx.effect`), then run:

```powershell
& $dsh plugin --profile desktop remove dsh-sapphire-skin
```

---

## Runtime Debug API & Quality Gates

### Console API
Exposed at `window.__dshSapphireSkin` while active:
- `window.__dshSapphireSkin.prefs()` / `setPrefs({...})` — inspect or update preferences.
- `window.__dshSapphireSkin.triggerWhale()` — manually trigger a whale encounter / breach.
- `window.__dshSapphireSkin.oceanStats()` — read measured FPS, frame interval, and active renderer.
- `window.__dshSapphireSkin.restoreOfficial()` / `enable()` — toggle official look vs. Sapphire skin.
- `window.__dshSapphireSkinProbe` — inspect host service probes, token catalog count, and conflict diagnostics.

### Local Build & Verification
Requires Node.js ≥ 22 with zero external npm dependencies:

```powershell
npm run build              # Build compact lib/client.js from src/client/* (≤ 120 KB budget)
npm run verify             # Bundle sync check + size/pattern gates + 29 automated tests
npm run check:originality  # Automated originality & naming gate (add -- --naming-only offline)
```

---

## Originality, Inspiration & License

- Released under the [MIT License](./LICENSE).
- Conceptually inspired by community optical desktop UI craftsmanship, this project is a **100% original ground-up implementation** engineered natively for DeepSeek Harness. No source code, stylesheets, color tables, or visual assets from third-party projects are copied or redistributed.
- **Optional Companion Integration Credit**: If [PC2005-cloud/dsh-pet](https://github.com/PC2005-cloud/dsh-pet) is installed locally in DSH, the composer hero dynamically streams its local transparent action clips at runtime (no `dsh-pet` assets are bundled or redistributed in this repository; gracefully falls back to the original Sapphire Pixel Whale when absent). Third-party character assets remain subject to their original non-commercial terms and attribution.
- Unofficial community plugin; not affiliated with DeepSeek or any inspiration project.
