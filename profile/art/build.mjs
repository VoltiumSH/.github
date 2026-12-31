// npm ci && npm run build. The generated SVGs have no remote dependencies.
import { rows, line, box, g, at, anim, display, save, brand, lime, chalk, graphite } from './draw.mjs';
import { rack, rackDefs, rackMotion } from './rack.mjs';

import { parallel, snapshots } from './jobs.mjs';
import { workflow } from './workflow.mjs';
import { tameBanners } from './tame.mjs';

function grid() {
  let d = '';
  for (let i = -12; i < 21; i++) d += `M425 ${i * 42}l900 300M425 ${i * 42}l900 -450`;
  return g('', line(d, '#818d95', 1), ' opacity=".35" mask="url(#fade)"');
}

function hero(phone = false, share = false) {
  const defs =
    rackDefs() +
    '<linearGradient id="dissolve"><stop offset=".1" stop-color="black"/><stop offset=".7" stop-color="white"/></linearGradient>' +
    '<mask id="fade"><rect x="400" width="1000" height="850" fill="url(#dissolve)"/></mask>';
  const title = display('A machine for', 78, 59, 252, chalk) + display('every task.', 78, 59, 333, lime);
  const sub = display('Linux microVMs for agents and CI.', 28, 63, 425, '#d7dadc', -0.025);
  const copy = at(60, 55, brand('on-dark'), 0.46) + title + sub;
  const plate =
    (phone ? at(0, 47, grid()) : grid()) +
    at(675, 150, rack()) +
    line('M1141 45h23m-11.5-11.5v23M1141 527h23m-11.5-11.5v23', '#858F94', 1.5);
  const body = phone
    ? box(0, 0, 720, 902, graphite) +
      at(-494, 329, plate) +
      at(40, 39, brand('on-dark'), 0.54) +
      at(-16, -47, title) +
      at(-16, -67, sub)
    : box(0, 0, 1200, 630, graphite) + at(0, share ? 29 : 0, plate + copy);
  return { defs, css: share ? '' : rackMotion, body };
}
const name = 'Voltium. A machine for every task. Linux microVMs for agents and CI.';
save('hero', 1200, 572, name, hero());
save('hero-mobile', 720, 902, name, hero(true));

function examples(phone) {
  const a = parallel(),
    b = snapshots();
  const pane = (x, y, body) => `<svg width="600" height="424" x="${x}" y="${y}" overflow="hidden">${body}</svg>`;
  return {
    defs: a.defs + b.defs,
    css: a.css + b.css,
    body: pane(0, 0, a.body) + pane(phone ? 0 : 616, phone ? 440 : 0, b.body),
  };
}

function footer(dark) {
  const color = dark ? lime : graphite;
  const wing = rows(35, (i) =>
    line(`M${10 + i * 15} 55l14 -28`, color, 6, ` opacity="${(0.08 + i * 0.014).toFixed(2)}"`),
  );
  const pulse = anim('pulse', line('M16 41H535', color, 3, ' stroke-dasharray="54 546"'));
  const side = wing + pulse;
  return {
    css: '@keyframes pulse{to{stroke-dashoffset:-600}}.pulse{animation:pulse 5s ease-in-out infinite}',
    body:
      side + g('translate(1200 0) scale(-1 1)', side) + at(566, 7, brand(dark ? 'mark-lime' : 'mark-graphite'), 0.68),
  };
}
const runs = 'Parallel runs and snapshots. Serve three copies of an app on port 3000, or restore a saved machine.';
const route = 'A CLI or SDK request goes through the control plane to a host that boots a Linux microVM.';
save('workloads', 1216, 424, runs, examples(false));
save('workloads-mobile', 600, 864, runs, examples(true));
save('workflow', 1200, 304, route, workflow());
save('workflow-mobile', 640, 552, route, workflow(true));
save('footer-dark', 1200, 82, 'Voltium', footer(true));
save('footer-light', 1200, 82, 'Voltium', footer(false));
tameBanners();

if (process.argv.includes('--share')) save('share', 1200, 630, name, hero(false, true));
