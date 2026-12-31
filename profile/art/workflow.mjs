// Follow a request along a single bus. Keep all four stations visible at rest.
import { rows, path, line, box, dot, g, at, anim, use, def, display, lime, graphite, chalk } from './draw.mjs';

function terminal() {
  return (
    box(-82, -58, 166, 122, '#111517', 10, ' stroke="#9ba4a9" stroke-width="3"') +
    line('M-80 -28H80', '#798288', 2) +
    rows(3, (i) => dot(-65 + i * 14, -43, 3.5, i ? '#616b70' : lime)) +
    line('M-46 -2l26 20-26 20', lime, 8, ' stroke-linejoin="round"') +
    anim('blink', box(-3, 33, 38, 7, lime))
  );
}

function scheduler() {
  const hub =
    path('M-26 0L-5-11 26 0V10L5 21-26 10Z', '#171B1E') +
    path('M-26 0L5 11V21L-26 10Z', '#4B5256') +
    path('M-26 0L-5-11 26 0 5 11Z', '#8D979B');
  const links = 'M-70 -32L71 38M-71 38L71 -32M0 -57V63';
  return (
    line(links, '#738083', 3) +
    [
      [-71, -36],
      [0, -60],
      [71, -36],
      [-71, 34],
      [0, 58],
      [71, 34],
    ]
      .map(([x, y], i) => at(x, y, hub + anim('select', dot(0, 0, 5, lime), -i * 0.7)))
      .join('') +
    at(
      0,
      -8,
      path('M-51 0L-10-21 51 0V16L10 37-51 16Z', '#5b8210') +
        path('M-51 0L10 21V37L-51 16Z', '#92be2b') +
        path('M-51 0L-10-21 51 0 10 21Z', lime),
    )
  );
}

function host() {
  const unit =
    path('M-90 0L-18-36 90 0V20L18 56-90 20Z', '#111518') +
    path('M-90 0L18 36V56L-90 20Z', '#454C51') +
    path('M-90 0L-18-36 90 0 18 36Z', '#6c757a') +
    line('M-90 0L18 36 90 0', '#b0b6ba', 1.4) +
    g(
      'matrix(1 .3333 0 1 -90 0)',
      box(9, 6, 29, 8, '#191D20') +
        line(
          rows(6, (i) => 'M' + (45 + i * 5) + ' 5v10'),
          '#171b1e',
          2.7,
        ) +
        dot(94, 10, 4, lime),
    );
  return (
    rows(3, (i) => at(0, 19 - i * 27, unit)) +
    line(
      rows(9, (i) => `M${-48 + i * 8} ${-36 + i * 2.6667}l29 -14.5`),
      '#40474b',
      4,
    )
  );
}

function guest() {
  const square = 'M-71 0L-14-29 71 0 14 29Z';
  return (
    at(
      0,
      39,
      path('M-71 0V14L14 43 71 14V0Z', '#668719') + path('M-71 0V14L14 43V29Z', '#9bc82f') + path(square, lime),
    ) +
    path('M-71-42L14-13 71-42V39L14 68-71 39Z', '#354521', ' fill-opacity=".7" stroke="#baf13f" stroke-width="2"') +
    line('M14 -13V68M-14 -71V10L-71 39M-14 10L71 39', lime, 1.3, ' opacity=".55" stroke-dasharray="4 5"') +
    at(0, -42, path(square, '#576938', ' stroke="#c0fa38" stroke-width="2"')) +
    g('matrix(1 .34 0 1 -59 -26)', line('M0 6l15 12-15 12M25 29h21', chalk, 5))
  );
}

export function workflow(phone = false) {
  const xs = [141, 443, 747, 1057];
  const labels = ['CLI or SDK', 'Control plane', 'Host', 'Linux VM'];
  const figures = [terminal(), scheduler(), host(), guest()];
  const rail =
    path('M0 -8H67V-17L90 0 67 17V8H0Z', '#464e52') +
    line('M1 0H71', lime, 5, ' class="signal" stroke-dasharray="24 84"') +
    path('M67 -10L82 0 67 10Z', lime);
  // On a phone the request travels clockwise, without crossing another route.
  const nodes = phone
    ? [
        [161, 106],
        [479, 106],
        [479, 382],
        [161, 382],
      ]
    : xs.map((x) => [x, 120]);
  const rails = phone
    ? at(275, 106, use('rail')) +
      at(479, 248, g('rotate(90) scale(.52 .8)', use('rail'))) +
      at(365, 382, g('rotate(180)', use('rail')))
    : [245, 551, 856].map((x) => at(x, 124, use('rail'))).join('');
  const body =
    box(0, 0, 1200, 600, graphite) +
    box(0, 0, 1200, 600, 'url(#pins)') +
    rails +
    nodes
      .map(([x, y], i) =>
        at(x, y, figures[i] + display(labels[i], 32, -[76, 102, 35, 69][i], phone ? 118 : 137, chalk, -0.03)),
      )
      .join('');
  const defs =
    def('rail', rail) +
    '<pattern id="pins" patternUnits="userSpaceOnUse" width="24" height="24">' +
    dot(12, 12, 1.25, '#414649') +
    '</pattern>';
  const css = `
    @keyframes signal{to{stroke-dashoffset:-108}}
    @keyframes blink{50%{opacity:.16}}
    @keyframes select{0%,34%,100%{opacity:.28}14%,22%{opacity:1}}
    .signal{animation:signal 2s linear infinite}
    .blink{animation:blink 1.7s steps(1) infinite}
    .select{animation:select 4.2s ease infinite}`;
  return { defs, body, css };
}
