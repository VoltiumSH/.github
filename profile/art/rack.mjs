// The rack uses the brand kit's 1:3 front and 1:2 return. Light from upper left.
// x runs across the front panel, z runs toward the back of the machine.
import { brand, rows, path, line, box, dot, g, at, anim, use, def, grad, lime, graphite } from './draw.mjs';

const top = (body) => g('matrix(1 .33333 -.8 .4 172 -86)', body);
const front = (body) => g('matrix(1 .33333 0 1 0 0)', body);
const side = (body) => g('matrix(.8 -.4 0 1 310 103.33)', body);
const edge = 'M0 0l310 103.33 172-86';
const deck = 'M0 0l172-86 310 103.33-172 86Z';
const pitch = 310;

function casework(h, active = false) {
  const topCoat = active ? '#87b32d' : 'url(#lid)';
  const face = active ? 'url(#limeface)' : 'url(#plate)';
  const end = active ? '#69921A' : 'url(#side)';
  return (
    front(box(0, 0, pitch, h, face)) +
    side(box(0, 0, 215, h, end)) +
    path(deck, topCoat) +
    line(edge, active ? '#ecffa0' : '#9da4a8', 1.4) +
    line(`M0 ${h}l310 103.33 172-86`, active ? '#42561b' : '#101214', 2) +
    side(line('M0 0V' + h, active ? '#bfdc5d' : '#5f676b', 1.5))
  );
}

function face(active = false) {
  const ink = active ? '#344712' : '#16191B';
  const key = active ? '#8AB32C' : '#6e7579';
  const led = active ? '#294117' : lime;
  const screws = [9, 301].map((x) => [9, 36].map((y) => at(x, y, use('screw'))).join('')).join('');
  return (
    front(
      screws +
        box(21, 11, 59, 24, key, 2) +
        box(21, 10, 59, 23, ink, 2) +
        box(25, 14, 51, 14, active ? '#58771b' : '#0d0f10', 1) +
        anim('led', box(29, 18, 19, 6, active ? lime : '#819365', 1)) +
        line(
          rows(14, (i) => `M${90 + i * 5} 12v20`),
          ink,
          2.6,
        ) +
        box(183, 10, 65, 23, key, 2) +
        box(183, 9, 65, 23, ink, 2) +
        rows(2, (i) =>
          at(
            188 + 30 * i,
            13,
            box(0, 0, 24, 14, '#111518', 1) + line('M4 4h16', '#909799', 2) + line('M7 10h10', '#5b5e5f', 2),
          ),
        ) +
        [0, 1, 2].map((i) => anim('led', dot(261 + i * 12, 21, 3.2, led), -i * 0.65)).join('') +
        line('M20 39H290', active ? '#90b72b' : '#2b3034', 1.3),
    ) +
    side(
      line(
        rows(27, (i) => `M${16 + i * 4} 10v24`),
        ink,
        2.4,
      ) +
        line('M133 11h65M133 16h53M133 21h60', key, 2) +
        use('screw', 202, 34),
    )
  );
}

function cover() {
  return top(
    box(9, 10, 292, 195, 'none', 5, ' stroke="#959a9d" stroke-width="1.3"') +
      line('M11 204h288V12', '#202427', 1.5) +
      [21, 289].map((x) => [22, 193].map((y) => use('screw', x, y)).join('')).join('') +
      path('M34 33H268L282 47V158L264 176H34Z', '#34393C') +
      path('M34 34H267L281 48V159L264 176H34Z', '#4a5155') +
      line(
        rows(22, (i) => `M46 ${46 + i * 5.6}h38m142 0h38`),
        '#1e2326',
        2.6,
      ) +
      line('M34 177H264L282 159', '#879094', 1.5) +
      at(101, 56, brand('bolt-graphite') + anim('power', brand('bolt-graphite').replace(graphite, lime)), 1.02) +
      line('M40 190H268', '#383d40', 2) +
      line(
        rows(16, (i) => `M${210 + i * 4} 187v9`),
        '#34393C',
        1.7,
      ),
  );
}

function board() {
  const trace = rows(6, (i) => `M${122 + i * 12} 144v${14 + i * 4}l-16 16v${20 - i * 4}`);
  return top(
    box(8, 7, 294, 201, '#24352c', 4) +
      box(13, 12, 284, 191, '#304631', 3) +
      line(trace, '#94ad55', 2) +
      line(
        rows(6, (i) => `M124 ${76 + i * 12}h-33l-14 14H23M190 ${76 + i * 12}h33l14 14h54`),
        '#90b65b',
        2,
      ) +
      rows(4, (i) => box(23, 23 + i * 43, 42, 31, '#1b2524', 2) + box(248, 23 + i * 43, 37, 31, '#1b2524', 2)) +
      box(94, 49, 123, 112, '#192021', 4) +
      box(100, 55, 111, 100, '#92ad82', 3) +
      box(106, 61, 99, 88, '#333b3e', 2) +
      at(111, 70, brand('mark-lime'), 0.75) +
      rows(8, (i) => box(85 + i * 18, 21, 12, 18, '#111716', 1)),
  );
}

export function rackDefs() {
  return (
    grad('lid', ['#6A7175', '#484E53', '#30363a'], 'x2=".72" y2="1"') +
    grad('plate', ['#51585d', '#454b50', '#32383d']) +
    grad('side', ['#22282C', '#171D21', '#101518']) +
    grad('limeface', ['#ccff4e', lime, '#b2ed24']) +
    def('screw', dot(0, 0, 3.4, '#1d2124') + dot(0, 0, 2.6, '#7c8488') + line('M-1.5 1.5l3-3', '#202428', 1.3)) +
    def('tray', casework(45) + face()) +
    def('cover', use('tray') + cover()) +
    def('active', casework(45, true) + board() + face(true)) +
    def('seat', path(deck, '#131719') + front(box(10, 0, 292, 15, '#131719')) + side(box(0, 0, 204, 15, '#111517')))
  );
}

export function rack() {
  // One tray extends 150 units along its rails. The other bays stay fixed.
  return (
    line('M15 30V251M166 -64V218M467 56V275', '#111517', 14) +
    at(0, 236, use('tray')) +
    at(0, 221, use('seat')) +
    at(0, 174, use('tray')) +
    at(0, 158, use('seat')) +
    at(0, 148, path(deck, '#111517')) +
    at(0, 94, anim('slide', at(-120, 60, use('active')))) +
    anim('lift', use('cover'))
  );
}
export const rackMotion = `
  @keyframes slide{0%,18%,95%,100%{transform:none}45%,64%{transform:translate(116px,-58px)}}
  @keyframes lift{0%,18%,95%,100%{transform:none}43%,67%{transform:translateY(19px)}}
  @keyframes power{0%,31%,78%,100%{opacity:0}44%,65%{opacity:1}}
  .power{animation:power 9s ease infinite}
  @keyframes led{0%,100%,40%,68%{opacity:1}45%,62%{opacity:.27}}
  .slide,.lift{animation:slide 9s cubic-bezier(.52,0,.19,1) infinite}
  .lift{animation-name:lift}.led{animation:led 3.4s ease infinite}
`;
