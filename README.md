<p align="center">
  <img src="assets/icon.png" alt="Obsidian Atom" width="88" height="88" />
</p>

<h1 align="center">Obsidian Atom</h1>

<p align="center">
  A pitch-black VS Code theme suite with Atom Dark-inspired syntax highlighting, clear file tabs, and edge-to-edge UI polish.
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=imustakim.obsidian-atom">
    <img src="https://img.shields.io/visual-studio-marketplace/v/imustakim.obsidian-atom?style=flat-square&color=54C7FA&label=Marketplace" alt="VS Code Marketplace" />
  </a>
  <a href="https://marketplace.visualstudio.com/items?itemName=imustakim.obsidian-atom">
    <img src="https://img.shields.io/visual-studio-marketplace/i/imustakim.obsidian-atom?style=flat-square&color=8CE672" alt="Installs" />
  </a>
  <a href="https://github.com/imustakim/obsidian-atom/actions/workflows/ci.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/imustakim/obsidian-atom/ci.yml?style=flat-square&label=CI" alt="CI" />
  </a>
  <a href="https://github.com/imustakim/obsidian-atom/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/imustakim/obsidian-atom?style=flat-square&color=F5CD62" alt="MIT License" />
  </a>
</p>

<p align="center">
  <img src="assets/palette-preview.png" alt="Obsidian Atom and Obsidian Atom Soft preview" width="760" />
</p>

---

## Variants

| Theme | Editor | Sidebars & Panels | Best For |
| --- | --- | --- | --- |
| **Obsidian Atom** | `#000000` | `#050608` | OLED screens, low-light focus |
| **Obsidian Atom Soft** | `#0B0E14` | `#080B10` | Bright rooms, reduced screen glare |

## Highlights

- **Clear file tabs:** Distinct active, inactive, hovered, modified, pinned, and unfocused split-pane states.
- **Comfortable vibrancy:** Balanced Atom Dark syntax colors tuned for long sessions on `#000000` with a borderless active line.
- **Exact-color scope guides:** Six bracket colors matched directly to active bracket pair scope lines.
- **Broad language clarity:** Language-agnostic TextMate + semantic highlighting (`async`, `static`, bold declarations & early exits), refined for PHP, Twig, JS/TS, Python, Shell, SQL, CSS, JSON/YAML, Dockerfile, and `.env`.
- **Complete workbench UI:** Styled Command Palette, context menus, Sticky Scroll, syntax-matched autocomplete icons, Git graph & merge editor, Debug panels, and Terminal status decorations.

## Install

Press `Cmd+P` / `Ctrl+P` in VS Code and run:

```text
ext install imustakim.obsidian-atom
```

Then open **Preferences: Color Theme** (`Cmd+K Cmd+T`) and choose **Obsidian Atom** or **Obsidian Atom Soft**.

## Recommended Settings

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

## License

[MIT](LICENSE)
