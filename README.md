<p align="center">
  <img src="assets/banner.png" alt="Eclipse Wave" width="100%" />
</p>

<h1 align="center">🌊 Eclipse Wave</h1>

<p align="center">
  <strong>Four soothing themes for every hour you code — from first light to midnight.</strong><br />
  Soft on your eyes, clear in your terminal, calm while your AI writes the next diff.
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=ArinMandal.eclipse-wave">
    <img src="https://img.shields.io/visual-studio-marketplace/v/ArinMandal.eclipse-wave?label=version&color=929BE4&labelColor=12151F" alt="Version" />
  </a>
  <a href="https://marketplace.visualstudio.com/items?itemName=ArinMandal.eclipse-wave">
    <img src="https://img.shields.io/visual-studio-marketplace/i/ArinMandal.eclipse-wave?label=installs&color=54BAC7&labelColor=12151F" alt="Installs" />
  </a>
  <a href="https://marketplace.visualstudio.com/items?itemName=ArinMandal.eclipse-wave">
    <img src="https://img.shields.io/visual-studio-marketplace/r/ArinMandal.eclipse-wave?label=rating&color=C7AF7B&labelColor=12151F" alt="Rating" />
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-6FB592?labelColor=12151F" alt="License" />
  </a>
</p>

<p align="center">
  <a href="https://ko-fi.com/arinmandal"><img src="https://img.shields.io/badge/Support%20on%20Ko--fi-FF5E5B?logo=kofi&logoColor=white" alt="Support on Ko-fi" /></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=ArinMandal.eclipse-wave&ssr=false#review-details">⭐ Rate Eclipse Wave</a>
</p>

---

## 🕰️ One theme for every hour

Eclipse Wave follows one idea: **a single night by the ocean, from the moment the moon covers the sun to the first light after.** Each variant is one moment of that night, so you can switch with your day and never feel like you changed themes.

| When you code             | Variant                   | The feeling                               |
| ------------------------- | ------------------------- | ----------------------------------------- |
| ☀️ Morning & bright rooms | **Eclipse Wave Light**    | Warm dawn paper, deep violet ink          |
| 🌊 Day to evening         | **Eclipse Wave**          | Night sky over the ocean — the original   |
| ⛈️ Overcast & focus days  | **Eclipse Wave Storm**    | Cloud-grey sky, lightning-yellow keywords |
| 🌙 Late night & OLED      | **Eclipse Wave Midnight** | True black, soft moonlight, aurora colors |

Turn on **[Eclipse Mode](#-eclipse-mode--auto-day--night)** and VS Code switches between them for you.

---

## ☀️ Eclipse Wave Light

> React JSX · first light · built for daylight

<p align="center">
  <img src="assets/light-preview.png" alt="Eclipse Wave Light — React JSX preview" width="100%" />
</p>

The first light after the eclipse. A **warm paper** background instead of glaring white, **deep violet ink**, and gentle contrast that stays readable in a sunny room — no washed-out comments, no faint git colors.

---

## 🌊 Eclipse Wave

> TypeScript · night sky over the ocean · the original

<p align="center">
  <img src="assets/dark-preview.png" alt="Eclipse Wave — TypeScript preview" width="100%" />
</p>

Straight from the logo: **violet eclipse** keywords, **wave-cyan** functions and **cream moonlight** strings on a deep night-sky blue. Calm enough for a full workday, with enough color to read code at a glance.

---

## ⛈️ Eclipse Wave Storm

> Rust · thunderstorm · cloud-grey calm

<p align="center">
  <img src="assets/storm-preview.png" alt="Eclipse Wave Storm — Rust preview" width="100%" />
</p>

A **cloud-grey** sky instead of another blue-black. **Lightning-yellow** keywords, **electric-cyan** functions and **rain-washed mint** strings: bold accents on the calmest background in the family.

---

## 🌙 Eclipse Wave Midnight

> Python · moon & aurora · true OLED black

<p align="center">
  <img src="assets/midnight-preview.png" alt="Eclipse Wave Midnight — Python preview" width="100%" />
</p>

For 2 a.m. and OLED screens. **True black**, with text softened to **moonlight grey** so it doesn't glow or blur on black, and an **aurora** of green, violet and pink. No neon.

## ✨ Why Eclipse Wave

- 👓 **Soothing by design** — every color is tuned by measurement, not by eye: soft text contrast (~10.5:1), syntax colors in one calm band, quiet comments and line numbers. Tested against the most-installed themes on the Marketplace.
- ♿ **Accessible** — every syntax color passes **WCAG AA**, checked automatically on every build.
- 🤖 **Made for the AI era** — you read more than you write now: AI diffs, chat answers, agent output. Diff, merge and inline-suggestion colors are tuned to be clear without shouting.
- 🖥️ **Terminal colors that match** — all 16 terminal colors are designed for each variant, inside VS Code and out. Agent CLIs that use your terminal's colors look like Eclipse Wave too.
- 🌓 **Eclipse Mode** — automatic Light-by-day, Midnight-by-night switching.
- 🎯 **Complete** — 300+ UI colors: tabs, sidebar, git decorations, diff & merge editor, debug, notebooks, charts, all 35 IntelliSense icons, bracket pairs.
- 🌐 **Every language** — semantic highlighting for TypeScript, Python, Rust, Go, Java, C#, React, HTML, CSS, Markdown, SQL, Shell, YAML, TOML, Docker and more.

**For everyone:** if you're writing your first `print("hello")`, vibe coding with an AI agent, or shipping production systems, Eclipse Wave stays out of your way and lets the code speak.

---

## 🚀 Installation

**VS Code**

1. Open **Extensions** (`Ctrl+Shift+X`) and search **Eclipse Wave**
2. Click **Install**
3. Press `Ctrl+K Ctrl+T` and pick a variant

**Cursor / Windsurf / VSCodium** (via [Open VSX](https://open-vsx.org/extension/ArinMandal/eclipse-wave))

Search **Eclipse Wave** in the Extensions view, install, then run **Preferences: Color Theme**.

---

## 🌓 Eclipse Mode — Auto Day / Night

Let VS Code follow your operating system: **Light** by day, **Midnight** by night.

Add this to your `settings.json` (`Ctrl+Shift+P` → **Preferences: Open User Settings (JSON)**):

```json
{
	"window.autoDetectColorScheme": true,
	"workbench.preferredLightColorTheme": "Eclipse Wave Light",
	"workbench.preferredDarkColorTheme": "Eclipse Wave Midnight"
}
```

> Tip: prefer a softer night? Use `Eclipse Wave` or `Eclipse Wave Storm` as your dark theme.

---

## 🖥️ Terminal Colors

**Inside VS Code** — nothing to do. The integrated terminal already uses each variant's matching colors.

**AI agents in the terminal** — CLI tools that follow your terminal's 16 colors pick up Eclipse Wave automatically. In Claude Code, for example, run `/theme` and choose the **ANSI** option to use them.

### Windows Terminal

**Option A — automatic (recommended)**

1. Download [`windows-terminal.json`](https://raw.githubusercontent.com/arinmandal/Eclipse-Wave/main/extras/windows-terminal.json).
2. Put it in `%LOCALAPPDATA%\Microsoft\Windows Terminal\Fragments\EclipseWave\` (create the folder).
3. Restart Windows Terminal → `Ctrl+,` → **Profiles → Defaults → Appearance → Color scheme** → pick an Eclipse Wave variant.

**Option B — manual**

1. Press `Ctrl+Shift+,` to open `settings.json`.
2. Paste the scheme objects from the file into the `"schemes": [ ... ]` list and save.
3. Pick the scheme in Settings as above.

### iTerm2 (macOS)

1. Download a preset from [`extras/iterm`](https://github.com/arinmandal/Eclipse-Wave/tree/main/extras/iterm) — one file per variant.
2. iTerm2 → **Settings → Profiles → Colors → Color Presets → Import…**
3. Select the imported preset from **Color Presets**.

---

## ⚙️ Recommended Settings

```json
{
	"editor.fontFamily": "'JetBrains Mono', 'Fira Code', Consolas, monospace",
	"editor.fontSize": 14,
	"editor.lineHeight": 1.6,
	"editor.fontLigatures": true,
	"editor.cursorBlinking": "smooth",
	"editor.cursorSmoothCaretAnimation": "on",
	"editor.smoothScrolling": true,
	"editor.bracketPairColorization.enabled": true,
	"editor.guides.bracketPairs": "active"
}
```

---

## 🕊️ Prefer the v2 colors?

Version 3.0.0 is a full color redesign. To keep the previous look: open Extensions, right-click **Eclipse Wave** → **Install Specific Version…** → **2.2.0**, then turn off **Auto Update** for it.

---

## 💜 Support

If Eclipse Wave makes your hours at the editor a little calmer, you can [buy me a coffee on Ko-fi](https://ko-fi.com/arinmandal) or [leave a rating](https://marketplace.visualstudio.com/items?itemName=ArinMandal.eclipse-wave&ssr=false#review-details). Both help more people find it.

---

## 🛠️ Contributing

Issues and pull requests are welcome!

1. Fork the repo and create a branch (`git checkout -b feature-new`)
2. Change colors only in `src/palette.ts`, then run `npm run build`
3. Commit, push and open a pull request

---

## 📜 License

[MIT](LICENSE) — free to use, modify and share.

---

## 👤 Author

Built with ❤️ by **Arin Mandal** · GitHub: [@arinmandal](https://github.com/arinmandal)
