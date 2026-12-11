# dsh-sapphire-skin

**English** | [简体中文](./README.md)

**A Sapphire Optical UI theme suite for DeepSeek Harness (DSH) Desktop & Web.**

Built natively on top of DSH's official Cordis + Theme + Slots extension points — no host binary patching, no CDP injection, zero runtime third-party dependencies, instant one-click restore to official look, and zero-residue teardown.

---

## Key Features

### 1. Four Original Sapphire Palettes (2 Dark + 2 Light, Dual-Mode Tokens)
- **Sapphire Abyss**: Deep midnight indigo canvas with royal sapphire specular highlights.
- **Cobalt Slate**: Low-saturation cool mineral slate tuned for long coding sessions.
- **Crystal Porcelain**: Multi-step cool porcelain light surfaces that eliminate harsh glare.
- **Glacier Mist**: Soft icy blue-grey canvas for bright ambient environments.
- Every overridden token provides full `{ light, dark }` pairs following DSH's Light / Dark / System preference. All `4 themes × 2 schemes × 5 accents` pass automated **WCAG 2.1 contrast gates**.

### 2. Five Accent Presets & Three Corner Geometries
- **5 Accents**: Theme Auto / Royal Sapphire / Glacier Cyan / Amethyst Indigo / Titanium Mono.
- **3 Corners**: Sharp / Balanced / Soft — synchronized across composer, code blocks, cards, sidebar, and popovers.

### 3. Gem-Translucent Glass, Pointer Edge Glow & Couture Filigree
- **Multi-Layer Sapphire Glass**: Specular top rim (`inset 0 1px 0`), hairline borders, refined code blocks & tactile `kbd` keycaps, active sidebar accent bar, and restrained `backdrop-filter` overlays.
- **Caustic Top Edge & 60fps Pointer Edge Glow**: 1.5px sapphire-to-cyan refractive hairline across the composer top edge, plus pointer-tracking refractive edge blades on the composer, dashboard, and studio drawer.
- **Sapphire Couture Filigree**: Multi-stop dispersive Bezier wings, translucent crystal veils, orbital dashed micro-arcs, and breathing 4-point star flares framing the composer and wide canvas margins (`pointer-events: none`).
- **Performance First**: Fluid / Subtle / Off motion tiers respecting `prefers-reduced-motion`; zero `!important`, zero `:has()`, zero full-tree `#root` `MutationObserver`.

### 4. Precision Optics Backdrop & Wallpaper Studio
- 5 built-in ambient presets: **Liquid Sapphire (default)** / **Micro Matrix** / **Starfield** / **Sapphire Aurora** / **Frost Caustic**, plus Clean mode.
- **Default Liquid Sapphire Precision Optics**: 3 async GPU aurora orbs + **dual-tier 32px / 128px optical coordinate grid & `+` reticles** + **interactive pointer optical probe illuminating nearby grid cells** + **grid-routed photon data pulses with 90° corner flashes** + **slow-rotating distant telemetry arcs** + **subtle oblique optical sweep** (25fps throttled, 0fps sleep when hidden).
- Local **Image (PNG / JPG / WebP) & Video (MP4 / WebM)** wallpaper import stored locally in browser `IndexedDB` (never uploaded) with Blur / Brightness / Scrim sliders.

### 5. 5-Tab Sapphire Command Hub & Interactive Companions
- **5-Tab Empty-Home Command Hub** (`Overview / Todo / Focus / Prompts / More`): Appears cleanly above the composer on new-session screens, collapses into a top-left pill, and hides automatically during active chats:
  - **Overview**: Live `HH:MM` clock, active streak badge, click-to-cycle theme card, and a calendar-aligned **18-week Sapphire Activity Heatmap** with month ruler, weekday ruler (Mon–Sun), today highlight ring, and instant hover/click date detail bar (local activity stored only in `localStorage`).
  - **Todo**: Enter-to-add checklist with toggle, delete, and clear-completed actions.
  - **Focus (Sapphire Pomodoro)**: `25m / 5m / 15m` modes with progress bar; keeps running when collapsed and displays the live countdown inside the top-left pill.
  - **Prompts**: 4 built-in bilingual presets + custom prompt CRUD; one-click fills the composer input directly (falls back to clipboard copy).
  - **More**: Click-to-copy workspace list and keyboard shortcuts reference.
- **Interactive Composer Hero + Mini Sapphire Followers**: Autonomous patrol, fenced dragging (≤ 180px above composer), gravity free-fall bounce, and landing sapphire ripples. When [dsh-pet](https://github.com/PC2005-cloud/dsh-pet) is installed locally, the hero streams its local transparent action clips (idle, walk, drag, tap, nap) while Crystal Jelly & Star Shard follow closely as mini sapphire guardian pets.

### 6. Top-Right Studio Launcher & One-Click Restore
- **Top-Right Native-Aligned Launcher**: Collapsed by default into a `28×28` sapphire gem icon aligned beside DSH's top-right toolbar buttons (never blocked by bottom-right widgets). Click or press **`Alt+Shift+S`** to open the 5-tab Studio Drawer (Theme / Optics / Ambient / Studio / System) with Dark / Light / System mode syncing.
- **Native DSH Settings Section**: Integrates cleanly under Settings with automatic Chinese/English locale detection.
- **One-Click Restore Official Look**: Immediately disposes all token overrides, styles, and wallpapers and restores the prior host theme preference.

---

## Installation

> **Note**: To manage the `desktop` profile, always invoke the `dsh` CLI bundled with the DSH Desktop app (on Windows: `%LOCALAPPDATA%\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd`).

### GitHub (Recommended)

Prebuilt `lib/client.js` is committed directly to the repository with no `prepare` build script, avoiding pnpm build-script blocks.

```powershell
$dsh = "$env:LOCALAPPDATA\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd"
& $dsh plugin --profile desktop add github:itachi456-glit/dsh-sapphire-skin
# Same bundle works for web profile:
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

Enable `dsh-sapphire-skin` inside DSH's Plugins view (or add `"dsh-sapphire-skin"` to `dsh.profile.bundles`) and restart the app.

---

## Updating

When a new version is released, run the command matching your installation method and **restart DSH Desktop** (all preferences, todos, prompts, activity calendar, and local wallpapers are stored in browser `localStorage` / `IndexedDB` and are **fully preserved across updates**):

- **Installed via GitHub** (refreshes to latest `main`):
  ```powershell
  $dsh = "$env:LOCALAPPDATA\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd"
  & $dsh plugin --profile desktop add github:itachi456-glit/dsh-sapphire-skin
  # Use --profile web for dsh web
  ```
- **Installed via npm / Plugin Market**: Click update in DSH Plugins view, or run:
  ```powershell
  & $dsh plugin --profile desktop add dsh-sapphire-skin@latest
  ```
- **Installed via local `link:`**: Run `git pull` in your clone and restart DSH Desktop.

---

## Restore & Uninstall

- **Instant Restore**: Open the studio (`Alt+Shift+S`) or Settings section and click **Restore Official Look**.
- **Uninstall**: Disable the plugin (all DOM nodes, styles, root attributes, CSS custom properties, slots, and listeners are cleaned via `ctx.effect`), then run:

```powershell
& $dsh plugin --profile desktop remove dsh-sapphire-skin
```

---

## Development & Quality Gates

Requires Node.js ≥ 22 with zero external npm dependencies:

```bash
npm run build              # Assemble compact lib/client.js from src/client/*
npm run verify             # Bundle sync check + 24 automated test gates (WCAG, zero-residue, real UI render)
npm run check:originality  # Automated originality & naming gate
```

---

## Originality, Inspiration & License

- Licensed under the [MIT License](./LICENSE).
- Inspired conceptually by community optical desktop UI craft, this project is a **100% original ground-up implementation** engineered natively for DeepSeek Harness. No source code, stylesheets, color tables, or assets from third-party projects are copied or redistributed.
- **Optional Companion Integration Credit**: If you have [PC2005-cloud/dsh-pet](https://github.com/PC2005-cloud/dsh-pet) installed locally in DSH, the composer hero dynamically streams its local transparent action clips at runtime (no `dsh-pet` assets are bundled or redistributed here; gracefully falls back to the original Sapphire Whale when not installed). Character assets remain subject to `dsh-pet`'s non-commercial asset terms and attribution.
- Unofficial community plugin; not affiliated with DeepSeek or any inspiration project.
