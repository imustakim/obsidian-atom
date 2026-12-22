# Contributing to Obsidian Atom

Thank you for helping improve **Obsidian Atom**! Whether you're reporting a syntax scope mismatch in a specific language or suggesting a UI polish tweak, contributions are very welcome.

## Design Principles

When proposing changes, please keep the theme's core direction in mind:
1. **Pitch-black focus (`#000000`) & Soft daytime companion (`#0B0E14`):** Keep editor backgrounds faithful and use subtle luminance shifts for UI hierarchy.
2. **Balanced vibrancy & eye comfort:** Colors should pop clearly on `#000000` without causing eye fatigue or halation during long sessions.
3. **Language-agnostic core first:** Prefer standard TextMate scopes and `semanticTokenColors` before adding language-specific overrides.
4. **Keep both variants in sync:** Any syntax or semantic change in `Obsidian-Atom-color-theme.json` should also be applied to `Obsidian-Atom-Soft-color-theme.json`.

## Local Development Workflow

1. Clone the repository and open it in VS Code:
   ```bash
   git clone https://github.com/imustakim/obsidian-atom.git
   cd obsidian-atom
   code .
   ```
2. Press **`F5`** in VS Code to launch an **Extension Development Host** window with live theme reloading.
3. To inspect any token's TextMate scopes and semantic token type, run **`Developer: Inspect Editor Tokens and Scopes`** from the Command Palette (`Cmd+Shift+P` / `Ctrl+Shift+P`).
4. Validate your changes before committing:
   ```bash
   npm run validate
   ```

## Submitting a Pull Request

- Keep PRs focused on a single improvement or language fix.
- Include before/after screenshots whenever changing visual colors or UI states.
- Make sure `npm run validate` passes with zero errors.
