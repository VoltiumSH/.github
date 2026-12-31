// Small SVG helpers. Outline display text so GitHub needs no embedded fonts.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import * as fontkit from 'fontkit';

const require = createRequire(import.meta.url);
const inter = fontkit.openSync(require.resolve('@fontsource/inter/files/inter-latin-700-normal.woff2'));
export const lime = '#C0FA38',
  chalk = '#FAFBFA',
  graphite = '#232629';
export const brand = (name) =>
  readFileSync(new URL('brand/voltium-' + name + '.svg', import.meta.url), 'utf8')
    .replace(/^<svg[^>]*>|<\/svg>\s*$/g, '')
    .trim();
export const rows = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
export const path = (d, fill, a = '') => `<path fill="${fill}" d="${d}"${a}/>`;
export const line = (d, stroke, w = 1, a = '') => path(d, 'none', ` stroke="${stroke}" stroke-width="${w}"${a}`);
export const box = (x, y, w, h, fill, r = 0, a = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${r ? ' rx="' + r + '"' : ''}${a}/>`;
export const dot = (x, y, r, c, a = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"${a}/>`;
export const g = (t, body, a = '') => `<g${t ? ' transform="' + t + '"' : ''}${a}>${body}</g>`;
export const at = (x, y, body, s = 1) => g(`translate(${x} ${y})${s === 1 ? '' : ' scale(' + s + ')'}`, body);
export const anim = (name, body, delay = 0) =>
  g('', body, ` class="${name}"${delay ? ' style="animation-delay:' + delay + 's"' : ''}`);
export const use = (id, x = 0, y = 0) => `<use href="#${id}" x="${x}" y="${y}"/>`;
export const def = (id, body) => g('', body, ` id="${id}"`);
export const grad = (id, colors, coords = '') =>
  `<linearGradient id="${id}" ${coords}>` +
  colors.map((c, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`).join('') +
  '</linearGradient>';
export const mono = (str, size, x, y, fill, space = 0) =>
  `<text x="${x}" y="${y}" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="${size}" font-weight="600" letter-spacing="${space}" fill="${fill}">${str}</text>`;
export function display(str, size, x, y, fill, tracking = -0.047, face = inter) {
  const k = size / face.unitsPerEm;
  const { glyphs, positions } = face.layout(str);
  const data = glyphs
    .map(({ path }, i) => {
      const pos = positions[i];
      const d = path.commands
        .map(({ command, args }) => {
          const op = { moveTo: 'M', lineTo: 'L', quadraticCurveTo: 'Q', bezierCurveTo: 'C', closePath: 'Z' }[command];
          return (
            op +
            args
              .map((v, j) => Math.round(10 * (j % 2 ? y - (v + pos.yOffset) * k : x + (v + pos.xOffset) * k)) / 10)
              .join(' ')
          );
        })
        .join('');
      x += pos.xAdvance * k + size * tracking;
      return d;
    })
    .join('');
  return path(data, fill);
}

const out = new URL('../assets/', import.meta.url);
mkdirSync(out, { recursive: true });
export function save(file, w, h, title, { defs = '', css = '', body }, dest = out) {
  const style = css ? `<style>@media(prefers-reduced-motion:no-preference){${css}}</style>` : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}">
<title>${title}</title>
<defs>${defs}</defs>
${style}
${body}
</svg>\n`;
  writeFileSync(new URL(file + '.svg', dest), svg);
  console.log(file, Buffer.byteLength(svg), 'bytes');
}
