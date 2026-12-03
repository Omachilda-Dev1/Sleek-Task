// Column accents are named inks. Each maps to a CSS custom property, so the
// light (whiteprint) and dark (blueprint) themes can tune them separately.
export const COLUMN_ACCENTS = [
  { value: 'slate',  label: 'Slate'  },
  { value: 'sky',    label: 'Sky'    },
  { value: 'blue',   label: 'Blue'   },
  { value: 'navy',   label: 'Ink'    },
  { value: 'amber',  label: 'Amber'  },
  { value: 'violet', label: 'Violet' },
  { value: 'green',  label: 'Green'  },
  { value: 'red',    label: 'Red'    },
];

export const accentVar = (accent) =>
  `var(--ink-${COLUMN_ACCENTS.some(a => a.value === accent) ? accent : 'slate'})`;

export const PRIORITIES = [
  { value: 'high',   label: 'High',   bars: 3 },
  { value: 'medium', label: 'Medium', bars: 2 },
  { value: 'low',    label: 'Low',    bars: 1 },
];
