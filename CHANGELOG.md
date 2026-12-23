# Changelog

All notable changes to **Obsidian Atom** are documented in this file.

## [1.5.4] - 2026-12-22

### Changed
- Removed badges from README for a cleaner Marketplace and GitHub page.

## [1.5.3] - 2026-12-22

### Changed
- Streamlined README for clearer presentation on GitHub and the VS Code Marketplace.

## [1.5.2] - 2026-12-22

### Changed
- Updated Marketplace documentation, license metadata, and package keywords.

## [1.5.1] - 2026-12-22

### Changed
- Removed excessive underlines from function/method declarations & calls (`entity.name.function`), class/interface/struct/enum declarations, and CSS ID selectors to eliminate clutter.
- Replaced declaration underlines with clean **bold** differentiation, keeping `underline` strictly for links/URLs (Markdown & comments) and inherited parent classes (`extends`/`implements`).

## [1.5.0] - 2026-12-22

### Added
- **Obsidian Atom Soft** sibling variant (`#0B0E14` editor / `#080B10` sidebars) for daytime glare reduction.
- All 33 syntax-matched `symbolIcon.*` colors for Autocomplete, Breadcrumbs, and Outline.
- Semantic modifiers for `async` functions/methods (*italic*) and `static` members.
- Dedicated `Dockerfile`, `.env`, and `.ini` syntax rules.
- Full tooling & edge-to-edge UI polish: Xdebug/Python Debug Panels, Git Source Control Graph (`scmGraph.*`), GitLens inline blame & gutter, 3-Way Merge Editor, Multi-Diff Editor, Terminal Shell Integration status dots & sticky scroll, context menus, Command Center, toolbars, pinned tab dividers, validation popups, Explorer error/warning states, linked tag editing, Quick Fix lightbulbs, chat/inline-chat, sash hover borders, progress bars, and minimap Git gutters.

## [1.4.0] - 2026-12-22

### Added
- Dedicated **Twig** template syntax scopes (delimiters, tags, filters, functions, tests, operators).
- Warm **bold** early-exit & async flow keywords (`return`, `throw`, `break`, `continue`, `await`, `yield`).
- Styled Command Palette, keybinding badges, Sticky Scroll, Inlay Hints, Ghost Text, CodeLens, unused code dimming, scrollbar overview ruler markers, Git Merge Conflicts, folded regions, Debug & Test icons, and Settings Editor.

### Changed
- Softened peak white/gold/green luminance by ~5–8% to minimize OLED/Retina halation on `#000000`.
- Switched active line highlight to a smooth borderless tint (`#0C1018`) and balanced active bracket scope lines to ~85% (`D9`) exact bracket color match.

## [1.3.0] - 2026-12-22

### Changed
- Lifted overall syntax brightness, scope bracket vibrancy, and ANSI terminal colors.

## [1.2.0] - 2026-12-22

### Changed
- Matched active bracket pair scope lines (`editorBracketPairGuide.activeBackground1..6`) to exact bracket colors and boosted indent/scope guide visibility on `#000000`.

## [1.1.0] - 2026-12-22

### Changed
- Upgraded scope bracket pair colorization (`editorBracketHighlight.foreground1..6`) and added bracket pair guides.
- Increased syntax color vibrancy across all token groups.

## [1.0.0] - 2026-12-22

### Added
- Initial standalone release of **Obsidian Atom** with pitch-black `#000000` canvas, clear file tab hierarchy, semantic highlighting, and tailored scopes for PHP, JavaScript/TypeScript, Python, Shell, and SQL.
