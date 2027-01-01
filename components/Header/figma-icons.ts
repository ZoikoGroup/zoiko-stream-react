import { createLucideIcon } from 'lucide-react';

// The design uses earlier Lucide drawings of these glyphs; the installed version has redrawn them.

export const Building2 = createLucideIcon('building-2', [
  ['path', { d: 'M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z', key: 'body' }],
  ['path', { d: 'M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2', key: 'left' }],
  ['path', { d: 'M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2', key: 'right' }],
  ['path', { d: 'M10 6h4', key: 'row1' }],
  ['path', { d: 'M10 10h4', key: 'row2' }],
  ['path', { d: 'M10 14h4', key: 'row3' }],
  ['path', { d: 'M10 18h4', key: 'row4' }],
]);

export const Megaphone = createLucideIcon('megaphone', [
  ['path', { d: 'm3 11 18-5v12L3 14v-3z', key: 'horn' }],
  ['path', { d: 'M11.6 16.8a3 3 0 1 1-5.800-1.600', key: 'grip' }],
]);

export const Tags = createLucideIcon('tags', [
  ['path', { d: 'm15 5 6.300 6.300a2.400 2.400 0 0 1 0 3.400L17 19', key: 'back' }],
  [
    'path',
    {
      d: 'M9.586 5.586A2 2 0 0 0 8.172 5H3a1 1 0 0 0-1 1v5.172a2 2 0 0 0 .586 1.414L8.290 18.290a2.426 2.426 0 0 0 3.420 0l3.580-3.580a2.426 2.426 0 0 0 0-3.420z',
      key: 'front',
    },
  ],
  ['circle', { cx: '6.5', cy: '9.5', r: '.5', fill: 'currentColor', key: 'hole' }],
]);
