// The parent organization's sky, ruler and two-font wordmark. The visiting
// cursor wears Voltium's lime, with the original logo as its name tag.
import { createRequire } from 'node:module';
import { openSync } from 'fontkit';
import { anim, at, box, brand, display, g, graphite, lime, line, path, rows, save } from './draw.mjs';

const require = createRequire(import.meta.url);
const face = (name, style = 'normal') =>
  openSync(require.resolve(`@fontsource/${name}/files/${name}-latin-400-${style}.woff2`));
const roman = face('instrument-serif'),
  italic = face('instrument-serif', 'italic'),
  anton = face('anton');

function wordmark(size, ink, accent) {
  const start = (roman.layout('tame.').advanceWidth * size) / roman.unitsPerEm;
  return display('tame.', size, 0, 0, ink, 0, roman) + display('gg', size, start, 0, accent, 0, italic);
}

// A moving band of ordered dither, with the densest pixels at the edges.
function sky(w, h, dark) {
  const ranks = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const dots = rows(Math.ceil(h / 14) + 2, (j) =>
    rows(Math.ceil(w / 14) + 3, (i) => {
      const x = i * 14 - 14,
        y = j * 14 - 14;
      const wave = Math.sin(x / 99 + y / 60) + 0.6 * Math.cos(x / 52 - y / 71);
      const edge = Math.abs(y / h - 0.5);
      return ranks[(j % 4) * 4 + (i % 4)] < 2 + wave * 2.1 + edge * 7 ? `M${x} ${y}h8v8h-8z` : '';
    }),
  );
  return anim('cloud', path(dots, dark ? '#ABE0FD' : '#fff', dark ? ' opacity=".17"' : ' opacity=".48"'));
}

function banner(dark, phone) {
  const [w, h] = phone ? [720, 338] : [1200, 300];
  const [ink, accent] = dark ? ['#EEF5FF', '#ABE0FD'] : ['#0E235E', '#2B57C9'];
  const stops = dark ? ['#050B22', '#0E235E', '#3A4AA6', '#A873BE'] : ['#B7E3FB', '#ABE0FD', '#B7CAFA', '#E9C1E8'];
  const gradient = stops.map((c, i) => `<stop offset="${[0, 0.4, 0.74, 1][i]}" stop-color="${c}"/>`).join('');
  const frame = `M18 0H${w - 18}v6h6v6h6v6h6V${h - 18}h-6v6h-6v6h-6v6H18v-6h-6v-6H6v-6H0V18h6v-6h6v-6h6Z`;
  const defs = `<linearGradient id="sky" x2="0" y2="1">${gradient}</linearGradient><clipPath id="paper">${path(frame, ink)}</clipPath>`;
  const ticks =
    rows(Math.floor(w / 32), (i) => `M${(i + 1) * 32} 0v${(i + 1) % 4 ? 8 : 16}`) +
    rows(Math.floor(h / 32), (i) => `M0 ${(i + 1) * 32}h${(i + 1) % 4 ? 8 : 16}`);
  const [x, y] = phone ? [45, 41] : [46, 55];
  const selection =
    box(0, 0, 507, 187, 'none', 0, ` stroke="${accent}" stroke-width="3"`) +
    [
      [0, 0],
      [507, 0],
      [0, 187],
      [507, 187],
    ]
      .map(([a, b]) =>
        box(a - 6, b - 6, 12, 12, dark ? '#0E235E' : '#fff', 0, ` stroke="${accent}" stroke-width="3"`),
      )
      .join('');
  const pointer =
    path(
      'M0 0v55l16-14 11 23 12-6-11-23 20-2Z',
      lime,
      ` stroke="${graphite}" stroke-width="4" stroke-linejoin="round"`,
    ) +
    path('M36 52h144v5h5v39h-5v5H36v-5h-5V57h5Z', graphite) +
    at(42, 64, brand('on-dark'), 0.218);
  const tagline = phone
    ? display('SMALL TEAM. USEFUL TOOLS.', 59, 47, 307, ink, 0, anton)
    : display('SMALL TEAM.', 76, 703, 139, ink, 0, anton) + display('USEFUL TOOLS.', 76, 703, 221, ink, 0, anton);
  const arrow = path('M0 0H36V36H28V13L1 40L-5 34L21 8H0Z', ink);
  const body = g(
    '',
    box(0, 0, w, h, 'url(#sky)') +
      sky(w, h, dark) +
      line(ticks, ink, 2, ' opacity=".35"') +
      at(x, y, anim('select', selection) + at(19, 121, wordmark(169, ink, accent))) +
      tagline +
      at(w - 79, 48, anim('arrow', arrow), 0.88) +
      at(x + 485, y + 118, anim('cursor', pointer), phone ? 0.78 : 0.84),
    ' clip-path="url(#paper)"',
  );
  const css = `
    @keyframes drift{50%{transform:translate(14px,-12px);opacity:.64}}
    @keyframes hover{0%,12%,94%,100%{transform:none}38%,57%{transform:translate(-18px,21px)}74%{transform:translate(-5px,-24px)}}
    @keyframes pick{0%,12%,75%,100%{opacity:1}32%,48%{opacity:.08}}
    @keyframes away{0%,75%,100%{transform:none}87%{transform:translate(6px,-6px)}}
    .cloud{animation:drift 14s ease-in-out infinite}.cursor{animation:hover 9s ease-in-out infinite}
    .select{animation:pick 9s ease-in-out infinite}.arrow{animation:away 4.5s steps(3) infinite}`;
  save(
    'tame-' + (phone ? 'mobile-' : '') + (dark ? 'dark' : 'light'),
    w,
    h,
    'Visit tame.gg. Small team. Useful tools.',
    { defs, body, css },
  );
}
export function tameBanners() {
  for (const dark of [false, true]) for (const phone of [false, true]) banner(dark, phone);
}
