<p align="center">
  <img src="assets/icon.png" alt="Obsidian Atom icon" width="96" height="96" />
</p>

<h1 align="center">Obsidian Atom</h1>

<p align="center">
  A refined <strong>pitch-black</strong> VS Code theme suite with Atom Dark-inspired syntax highlighting, crisp file tab hierarchy, exact-color scope guides, and deep edge-to-edge UI polish.
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=imustakim.obsidian-atom">
    <img src="https://img.shields.io/visual-studio-marketplace/v/imustakim.obsidian-atom?style=flat-square&color=54C7FA&label=VS%20Code%20Marketplace" alt="VS Code Marketplace Version" />
  </a>
  <a href="https://marketplace.visualstudio.com/items?itemName=imustakim.obsidian-atom">
    <img src="https://img.shields.io/visual-studio-marketplace/i/imustakim.obsidian-atom?style=flat-square&color=8CE672" alt="Installs" />
  </a>
  <a href="https://github.com/imustakim/obsidian-atom/actions/workflows/ci.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/imustakim/obsidian-atom/ci.yml?style=flat-square&label=Validate" alt="CI Status" />
  </a>
  <a href="https://github.com/imustakim/obsidian-atom/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/imustakim/obsidian-atom?style=flat-square&color=F5CD62" alt="MIT License" />
  </a>
</p>

<p align="center">
  <img src="assets/palette-preview.png" alt="Obsidian Atom and Obsidian Atom Soft color palette preview" width="760" />
</p>

---

## Two Variants Included

| Variant | Editor Canvas | Sidebars & Panels | Best For |
| --- | --- | --- | --- |
| **Obsidian Atom** | `#000000` (Pitch Black) | `#050608` | Deep focus, OLED displays, and low-light sessions |
| **Obsidian Atom Soft** | `#0B0E14` (Charcoal Obsidian) | `#080B10` | Bright daytime rooms and reduced glossy screen glare |

---

## Highlights

- **Clear File Tab Hierarchy:** Active tabs lift cleanly (`#121721` / `#141A24`) with a crisp sky-blue top accent (`#54C7FA`), clear inactive tab contrast, distinct unfocused split-pane active tabs, multi-selected states, pinned-tab dividers, and warm amber modified markers.
- **Balanced Vibrancy & Eye Comfort:** Rich Atom Dark hues tuned against `#000000` so colors stay luminous without causing eye fatigue or text glow during extended sessions, paired with a smooth borderless current-line highlight.
- **Exact-Color Bracket Scope Lines:** Six distinct nesting bracket colors (`#F5CD5C`, `#E875F7`, `#54C7FA`, `#6EEB8D`, `#FA6B85`, `#32E3EC`) matched directly to active bracket pair scope guides.
- **Language-Agnostic Core + Surgical Language Tuning:** Strong universal TextMate + Semantic Token support (`async` italic cues, `static` differentiation, **bold** declarations, **bold** early exits like `return`/`throw`/`await`) with extra care for **PHP, Twig, JavaScript/TypeScript, Python, Shell, SQL, Dockerfile, CSS/SCSS, JSON/YAML, and `.env`/`.ini`**.
- **Edge-to-Edge Workbench Polish (504 UI Tokens):** Styled Command Palette, right-click Context Menus, Sticky Scroll, 33 syntax-matched Autocomplete/Outline `symbolIcon.*` colors, Inlay Hints, Git Source Control Graph, GitLens inline blame, 3-Way Merge & Multi-Diff Editors, Xdebug/Python Debug Variables & Watch pane, Test Explorer icons, and Integrated Terminal command status dots.

---

## Syntax Palette

| Role | Color | Hex | Style |
| --- | --- | --- | --- |
| Base Code & Identifiers | Soft Off-White | `#D0D9E8` | Regular |
| Comments | Cool Slate | `#7A89A3` | *Italic* |
| Control Keywords | Vivid Orchid | `#E875F7` | Regular |
| Early Exits (`return`, `throw`, `await`, `yield`) | Warm Magenta-Orchid | `#F76EE6` | **Bold** |
| Storage & Modifiers (`const`, `async`, `public`) | Electric Violet | `#C285FA` | Modifiers *Italic* |
| Functions & Methods | Sky Blue | `#4BB8FA` / `#66CEFF` | Declarations **Bold**, `async` *Italic* |
| Built-in Functions & Operators | Aqua Cyan | `#28DCE8` / `#24DCE8` | Regular |
| Classes, Types, Interfaces & `this`/`self` | Warm Sunlit Gold | `#F5CD62` | Declarations **Bold**, `this`/`self` *Italic* |
| Strings & Literal Strings | Lush Atom Green | `#8CE672` / `#6BE08D` | Docstrings *Italic* |
| Variables | Atom Coral | `#FA6178` | Regular |
| Parameters & CLI Flags | Warm Peach-Coral | `#FA9B7D` | Parameters *Italic* |
| Object Properties, JSON/YAML/CSS/`.env` Keys | Ice Sky Blue | `#9ECAF7` | Regular |
| Numbers, Constants & Decorators | Tangerine Amber | `#FA9F48` | Decorators *Italic*, Booleans/`null` **Bold** |

---

## Installation

### From VS Code Marketplace
1. Open **Extensions** (`Cmd+Shift+X` / `Ctrl+Shift+X`).
2. Search for **`Obsidian Atom`** (`imustakim.obsidian-atom`) and click **Install**.
3. Open **Preferences: Color Theme** (`Cmd+K Cmd+T`) and select **Obsidian Atom** or **Obsidian Atom Soft**.

### Via Quick Open
Press `Cmd+P` / `Ctrl+P`, paste the following command, and press Enter:

```text
ext install imustakim.obsidian-atom
```

---

## Recommended VS Code Settings

Add these optional settings to your `settings.json` to get the full experience (including active bracket-colored scope lines and comfortable breathing room):

```json
{
  "workbench.colorTheme": "Obsidian Atom",
  "editor.guides.bracketPairs": "active",
  "editor.guides.bracketPairsHorizontal": "active",
  "editor.lineHeight": 1.6,
  "editor.linkedEditing": true,
  "editor.cursorSmoothCaretAnimation": "on"
}
```

---

## Development & Publishing

```bash
# Validate both theme files (JSON, hex codes, bracket guides, duplicate scopes)
npm run validate

# Package a local .vsix
npm run package

# Publish to VS Code Marketplace (requires VSCE_PAT)
npm run publish:marketplace
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for local testing (`F5` Extension Development Host) and scope-inspection tips.

---

## License

Released under the [MIT License](LICENSE).
