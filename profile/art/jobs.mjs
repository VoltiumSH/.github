// Two illustrations for the README. Leave each example legible when paused.
import { rows, path, line, box, dot, g, at, anim, use, def, mono, display, lime, graphite, chalk } from './draw.mjs';

const plot = () => {
  const d = rows(25, (i) => `M0 ${i * 36 - 240}l600 200M0 ${i * 36 - 180}l600 -300`);
  return line(d, graphite, 1, ' opacity=".11"');
};

function caption(title) {
  return display(title, 49, 35, 71, graphite) + line('M35 98h530', graphite, 1.4, ' opacity=".32"');
}

export function parallel() {
  const shell =
    box(0, 0, 351, 145, graphite, 10, ' stroke="#F4F6F5" stroke-width="3"') +
    line('M2 49h347', '#586067', 1.6) +
    dot(26, 26, 6, lime) +
    line('M279 26h13m10 0h13m10 0h10', '#83898d', 3);
  const terms = rows(3, (i) => {
    const title = mono('vm-0' + (i + 1), 22, 46, 33, chalk);
    const command =
      g('', mono('$ npm run dev', 24, 20, 85, chalk), ' clip-path="url(#type)"') +
      anim('reply', mono('localhost:3000', 23, 20, 120, lime) + anim('caret', box(224, 101, 11, 22, lime)));
    const window = use('shell') + title + command;
    return at(175 - i * 51, 126 + i * 58, anim('run', window, -i * 0.24));
  });
  const defs =
    def('shell', shell) +
    '<clipPath id="type">' +
    box(18, 56, 204, 44, graphite, 0, ' class="typing"') +
    '</clipPath>';
  const css = `
    @keyframes run{0%,12%,80%,100%{transform:none}32%,57%{transform:translate(12px,-10px)}}
    @keyframes type{0%,14%,90%,100%{transform:none}22%,26%{transform:scaleX(0)}53%,85%{transform:scaleX(1)}}
    @keyframes reply{0%,14%,61%,100%{opacity:1}16%,57%{opacity:0}}
    .reply{animation:reply 8s linear infinite}
    @keyframes caret{50%{opacity:0}}
    .run{animation:run 8s ease-in-out infinite}.typing{animation:type 8s steps(16) infinite}
    .caret{animation:caret 1.4s steps(1) infinite}`;
  const body = box(0, 0, 600, 424, '#E6EBE9') + plot() + caption('Parallel runs') + terms;
  return { body, css, defs };
}

export function snapshots() {
  const plate =
    path('M0 0L128-64 320 0V17L192 81 0 17Z', '#161a1c') +
    path('M0 0L192 64V81L0 17Z', '#383e41') +
    path('M0 0L128-64 320 0 192 64Z', '#545B5F') +
    line('M0 0L192 64 320 0', '#8b9294', 1.4) +
    g('skewY(18.435)', box(16, 5, 28, 7, lime) + box(148, 6, 30, 5, '#1b2023'));
  const clock =
    dot(0, 0, 81, graphite) +
    line(
      rows(12, (i) => {
        const a = (i * Math.PI) / 6;
        const point = (r) => [Math.round(r * Math.cos(a)), Math.round(r * Math.sin(a))].join(' ');
        return 'M' + point(61) + 'L' + point(71);
      }),
      '#868f94',
      3,
    ) +
    line('M-104 -4A104 104 0 1 1 -64 82', lime, 8) +
    path('M-128 -16l24 34 26-34Z', lime) +
    dot(0, 0, 9, lime) +
    anim('time', line('M-32 20L0 0V-52', lime, 8, ' stroke-linecap="round"'));
  const dial = g('matrix(1 .33333 -.8 .4 160 0) scale(.68)', clock);
  const defs = def('slice', plate);
  const css = `
    @keyframes time{0%,6%{transform:rotate(0)}57%,100%{transform:rotate(-360deg)}}
    @keyframes recall{0%,8%,89%,100%{transform:none}46%,64%{transform:translateY(52px)}}
    @keyframes mid{0%,8%,89%,100%{transform:none}46%,64%{transform:translateY(24px)}}
    .time{animation:time 8s ease-in-out infinite}
    .recall{animation:recall 8s ease-in-out infinite}.middle{animation:mid 8s ease-in-out infinite}`;
  const body =
    box(0, 0, 600, 424, lime) +
    plot() +
    caption('Snapshots') +
    line('M140 162v195M268 120v133M460 162v195M332 218v187', graphite, 1.5, ' stroke-dasharray="5 6" opacity=".5"') +
    at(140, 305, use('slice')) +
    at(140, 252, anim('middle', use('slice'))) +
    at(140, 197, anim('recall', use('slice') + dial));
  return { body, css, defs };
}
