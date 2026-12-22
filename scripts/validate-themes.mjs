import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const pkgPath = path.join(root, "package.json");
const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));

const hexRe = /^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/;
let errors = 0;

function fail(msg) {
  console.error(`ERROR: ${msg}`);
  errors++;
}

if (!pkg.contributes?.themes?.length) {
  fail("package.json contributes.themes is empty");
}

if (pkg.icon && !fs.existsSync(path.join(root, pkg.icon))) {
  fail(`Missing icon file: ${pkg.icon}`);
}

const loadedThemes = [];

for (const entry of pkg.contributes.themes) {
  const themePath = path.join(root, entry.path);
  if (!fs.existsSync(themePath)) {
    fail(`Missing theme file: ${entry.path}`);
    continue;
  }

  const theme = JSON.parse(fs.readFileSync(themePath, "utf8"));
  loadedThemes.push({ label: entry.label, theme });

  for (const [key, val] of Object.entries(theme.colors ?? {})) {
    if (!hexRe.test(val)) {
      fail(`[${entry.label}] Invalid color hex for colors["${key}"]: ${val}`);
    }
  }

  for (const [key, val] of Object.entries(theme.semanticTokenColors ?? {})) {
    const color = typeof val === "string" ? val : val?.foreground;
    if (color && !hexRe.test(color)) {
      fail(`[${entry.label}] Invalid semantic color hex for "${key}": ${color}`);
    }
  }

  const seenScopes = new Map();
  for (const rule of theme.tokenColors ?? []) {
    const fg = rule.settings?.foreground;
    const bg = rule.settings?.background;
    if (fg && !hexRe.test(fg)) {
      fail(`[${entry.label}] Invalid foreground hex in token rule "${rule.name}": ${fg}`);
    }
    if (bg && !hexRe.test(bg)) {
      fail(`[${entry.label}] Invalid background hex in token rule "${rule.name}": ${bg}`);
    }
    const scopes = Array.isArray(rule.scope) ? rule.scope : rule.scope ? [rule.scope] : [];
    for (const scope of scopes) {
      if (seenScopes.has(scope)) {
        fail(`[${entry.label}] Duplicate TextMate scope "${scope}" in "${seenScopes.get(scope)}" and "${rule.name}"`);
      }
      seenScopes.set(scope, rule.name || "(unnamed)");
    }
  }

  for (let i = 1; i <= 6; i++) {
    const fg = theme.colors?.[`editorBracketHighlight.foreground${i}`];
    const act = theme.colors?.[`editorBracketPairGuide.activeBackground${i}`];
    if (!fg || !act || !act.toLowerCase().startsWith(fg.toLowerCase())) {
      fail(`[${entry.label}] Bracket level ${i} (${fg}) does not match active scope guide (${act})`);
    }
  }

  console.log(
    `OK: ${entry.label} | bg=${theme.colors["editor.background"]} | colors=${Object.keys(theme.colors).length} | semantic=${Object.keys(theme.semanticTokenColors).length} | tokens=${theme.tokenColors.length}`
  );
}

// Verify syntax parity between variants
if (loadedThemes.length >= 2) {
  const baseTokens = JSON.stringify(loadedThemes[0].theme.tokenColors);
  const baseSemantic = JSON.stringify(loadedThemes[0].theme.semanticTokenColors);
  for (const variant of loadedThemes.slice(1)) {
    if (JSON.stringify(variant.theme.tokenColors) !== baseTokens) {
      fail(`[${variant.label}] tokenColors diverged from ${loadedThemes[0].label}`);
    }
    if (JSON.stringify(variant.theme.semanticTokenColors) !== baseSemantic) {
      fail(`[${variant.label}] semanticTokenColors diverged from ${loadedThemes[0].label}`);
    }
  }
}

if (errors > 0) {
  console.error(`\nValidation failed with ${errors} error(s).`);
  process.exit(1);
}

console.log(`\nAll ${loadedThemes.length} theme variants validated cleanly for ${pkg.publisher}.${pkg.name}@${pkg.version}.`);
