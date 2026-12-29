// Builds marconi.css, and the generated parts of docs.md and check.html, from tokens.json and src/marconi.css.
//   node build.mjs          build
//   node build.mjs --check  change nothing; fail if a built file is out of date
import { readFileSync, writeFileSync } from 'node:fs';

const at = f => new URL(f, import.meta.url);
const read = f => readFileSync(at(f), 'utf8');
const tokens = JSON.parse(read('tokens.json'));
const { version } = JSON.parse(read('package.json'));
const colors = tokens.color.tokens;
const apps = tokens.apps.tokens;
const color = (theme, name) => {
  const t = colors.find(t => t.name === name);
  if (!/^#[0-9a-f]{6}$/i.test(t?.value?.[theme] ?? '')) throw new Error(`${name} needs a six-digit hex value for ${theme}`);
  return t.value[theme];
};

// Contrast. Text pairs and control edges stop the build. Chart colors only warn, since charts print their values.
const luminance = hex => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const grounds = ['background', 'card', 'popover', 'muted', 'secondary'];
const pairs = [
  ...grounds.flatMap(g => [['foreground', g, 4.5], ['muted-foreground', g, 4.5]]),
  ...['card', 'popover', 'accent', 'primary', 'secondary', 'destructive', 'warning', 'sidebar', 'sidebar-accent', 'sidebar-primary'].map(g => [`${g}-foreground`, g, 4.5]),
  ...['background', 'card'].flatMap(g => [['primary', g, 4.5], ['destructive', g, 4.5], ['input', g, 3], ['ring', g, 3]]),
  ['destructive', 'popover', 4.5],
  ['sidebar-primary', 'sidebar-accent', 3],
  ['sidebar-ring', 'sidebar', 3],
  ...[1, 2, 3, 4, 5].map(n => [`chart-${n}`, 'card', 3, 'warn']),
];
// Each app has one color. Everything tinted is mixed from it.
const mix = (hex, percent) => '#' + [1, 3, 5].map(i => Math.round(255 + (parseInt(hex.slice(i, i + 2), 16) - 255) * percent / 100).toString(16).padStart(2, '0')).join('');
const appColors = (app, theme) => theme === 'light'
  ? { primary: app.light, 'primary-foreground': '#ffffff', ring: app.light, card: mix(app.light, 6), muted: mix(app.light, 9), secondary: mix(app.light, 14), accent: mix(app.light, 14), lead: app.light, 'lead-foreground': '#ffffff', 'sidebar-primary': app.dark, 'sidebar-ring': app.dark }
  : { primary: app.dark, 'primary-foreground': '#121212', ring: app.dark, lead: app.light, 'lead-foreground': '#ffffff', 'sidebar-primary': app.dark, 'sidebar-ring': app.dark };
let failed = false;
for (const { id } of tokens.color.themes) for (const app of apps)
  for (const [front, back, least, level] of [...pairs, ['lead-foreground', 'lead', 4.5], ['sidebar-foreground', 'sidebar', 4.5]]) {
    const own = appColors(app, id);
    const get = name => own[name] ?? color(id, name);
    const ratio = contrast(get(front), get(back));
    if (ratio >= least) continue;
    if (level !== 'warn') failed = true;
    console.error(`${level === 'warn' ? 'warning' : 'error'}: ${app.name} ${id}: ${front} on ${back} is ${ratio.toFixed(2)}, needs ${least}`);
  }
if (failed) {
  console.error('Nothing written.');
  process.exit(1);
}

// marconi.css
const rem = px => `${parseFloat(px) / 16}rem`;
const flat = ['radius', 'spacing', 'rule', 'icon-size', 'icon-stroke'].flatMap(k => tokens[k].tokens);
const styles = tokens.type.groups.flatMap(g => g.styles.map(s => ({ family: g.family, ...s })));
const style = name => styles.find(s => s.name === name);
const icon = (theme, path) =>
  `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="%23${color(theme, 'muted-foreground').slice(1)}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>')`;
const themed = theme => [
  ...colors.map(t => `--${t.name}: ${appColors(apps[0], theme)[t.name] ?? color(theme, t.name)};`),
  `--lead: ${apps[0].light};`,
  '--lead-foreground: #ffffff;',
  `--chevron-down-icon: ${icon(theme, 'm6 9 6 6 6-6')};`,
  `--chevron-down-icon-50: ${icon(theme, 'm6 9 6 6 6-6')};`,
  `--check-icon: ${icon(theme, 'M20 6 9 17l-5-5')};`,
];
const block = (selector, lines) => `${selector} {\n${lines.map(l => `  ${l}`).join('\n')}\n}\n`;
const css = [
  `/*! Marconi ${version} | MIT | github.com/akalsey/marconi\n    Built by build.mjs from tokens.json and src/marconi.css. Edit those, not this. */\n`,
  tokens.type.fonts.map(f => `@font-face { font-family: '${f.family}'; src: url('./${f.file}') format('woff2'); font-weight: ${f.weight}; font-style: ${f.style}; font-display: swap; }\n`).join(''),
  block(':root', [
    ...flat.map(t => `--${t.name}: ${t.value};`),
    ...Object.entries(tokens.type.families).map(([k, v]) => `--font-${k}: ${v};`),
    ...styles.map(s => `--type-${s.name}: ${s.fontWeight} ${rem(s.fontSize)}/${s.lineHeight} var(--font-${s.family});`),
    `--text-sm: ${rem(style('body').fontSize)};`,
    `--text-xs: ${rem(style('small').fontSize)};`,
    ...themed('light'),
  ]),
  block('.dark', ['color-scheme: dark;', ...themed('dark')]),
  // .dark and [data-app] weigh the same, so the dark block must reset everything the light one sets.
  apps.slice(1).map(app => ['light', 'dark'].map(theme => `${theme === 'dark' ? '.dark' : ''}[data-app='${app.name}'] { ${Object.keys(appColors(app, 'light')).map(k => `--${k}: ${appColors(app, theme)[k] ?? color(theme, k)};`).join(' ')} }\n`).join('')).join(''),
  read('src/marconi.css'),
].join('\n');

// Generated parts of the docs and the check page
const between = (file, text) => {
  const old = read(file);
  const [start, end] = ['<!-- tokens:start -->', '<!-- tokens:end -->'];
  if (!old.includes(start) || !old.includes(end)) throw new Error(`${file} has lost its token markers`);
  return old.slice(0, old.indexOf(start) + start.length) + '\n' + text + '\n' + old.slice(old.indexOf(end));
};
const table = (head, rows) => [head, head.map(() => '---'), ...rows].map(r => `| ${r.join(' | ')} |`).join('\n');
const docs = between('docs.md', [
  '### Colors\n', table(['Variable', 'Light', 'Dark', 'Use'], colors.map(t => [`\`--${t.name}\``, `\`${t.value.light}\``, `\`${t.value.dark}\``, t.usage])),
  '\n### App colors\n', table(['`data-app`', 'Light', 'Dark'], apps.map(a => [`\`${a.name}\`${a.usage ? ` (${a.usage.replace('.', '').toLowerCase()})` : ''}`, `\`${a.light}\``, `\`${a.dark}\``])),
  '\n### Type\n', table(['Variable', 'Size', 'Weight', 'Use'], styles.map(s => [`\`--type-${s.name}\``, s.fontSize, s.fontWeight, s.usage])),
  '\n### Space, edges and icons\n', table(['Variable', 'Value', 'Use'], flat.map(t => [`\`--${t.name}\``, `\`${t.value}\``, t.usage])),
].join('\n'));
const swatches = between('check.html', colors.map(t => `<li><i style="background:var(--${t.name})"></i>${t.name}</li>`).join('\n'));

const outputs = { 'marconi.css': css, 'docs.md': docs, 'check.html': swatches };
const current = f => { try { return read(f); } catch { return null; } };
const stale = Object.keys(outputs).filter(f => current(f) !== outputs[f]);
if (process.argv.includes('--check')) {
  if (stale.length) {
    console.error(`Out of date: ${stale.join(', ')}. Run npm run build.`);
    process.exit(1);
  }
  console.log('Up to date.');
} else {
  for (const f of stale) writeFileSync(at(f), outputs[f]);
  console.log(stale.length ? `Marconi ${version}: wrote ${stale.join(', ')}` : `Marconi ${version}: nothing to change`);
}
