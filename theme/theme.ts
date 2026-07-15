import { createTheme, MantineColorsTuple } from '@mantine/core';

// Only two brand hues are used across the whole UI:
// brown  — accent / buttons / strong text  (base = 0xFF6B5540)
// taupe  — background / secondary surfaces (base = 0xFFAE9A8B)

const brown: MantineColorsTuple = [
  '#FAF6F1',
  '#E2DBD4',
  '#CAC0B6',
  '#B3A699',
  '#9B8B7B',
  '#83705E',
  '#6B5540', // base — matches 0xFF6B5540, used for buttons
  '#544232',
  '#3C3023',
  '#251D15',
];

const taupe: MantineColorsTuple = [
  '#FAF7F4',
  '#EBE4DF',
  '#DCD2CA',
  '#CCBFB5',
  '#BDADA0',
  '#AE9A8B', // base — matches 0xFFAE9A8B, used for background
  '#958376',
  '#7C6C61',
  '#63554C',
  '#4A3E35',
];

// Text/surface ramp — the exact mirror of `brown`, so every step is
// guaranteed to be a shade of the same brand color. Index 0 is the
// darkest (primary text, safe straight on the taupe background),
// index 9 is the lightest (only used inside light glass cards).
const dark: MantineColorsTuple = [
  '#251D15', // 0 — primary text
  '#3C3023', // 1 — text safe directly on the taupe background
  '#544232', // 2 — text safe only on light/glass surfaces
  '#6B5540', // 3
  '#83705E', // 4
  '#9B8B7B', // 5
  '#B3A699', // 6
  '#CAC0B6', // 7
  '#E2DBD4', // 8
  '#FAF6F1', // 9 — near-white surface fill
];

export const theme = createTheme({
  primaryColor: 'brown',
  primaryShade: 6,
  colors: {
    brown,
    taupe,
    dark,
  },
  fontFamily: 'var(--font-body), Arial, sans-serif',
  fontFamilyMonospace: 'var(--font-mono), monospace',
  headings: {
    fontFamily: 'var(--font-display), Arial, sans-serif',
    fontWeight: '600',
  },
  defaultRadius: 'lg',
  radius: {
    xs: '6px',
    sm: '10px',
    md: '16px',
    lg: '22px',
    xl: '32px',
  },
  other: {
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.iotech.kontrakinv2',
  },
});
