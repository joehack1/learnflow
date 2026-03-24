export const C = {
  cyan:      '#00F7FF',
  lightCyan: '#B0FFFA',
  pink:      '#FF0087',
  lightPink: '#FF7DB0',
  white:     '#ffffff',
  bg:        '#04050a',
  surface:   'rgba(255,255,255,0.04)',
  border:    'rgba(0,247,255,0.12)',
};

export const grad = {
  cyanPink:  `linear-gradient(135deg, ${C.cyan}, ${C.pink})`,
  cyanLight: `linear-gradient(135deg, ${C.cyan}, ${C.lightCyan})`,
  pinkLight: `linear-gradient(135deg, ${C.pink}, ${C.lightPink})`,
  surface:   `linear-gradient(135deg, rgba(0,247,255,0.08), rgba(255,0,135,0.08))`,
};

export const radius = { sm: 8, md: 12, lg: 16, xl: 20, pill: 30 };

export const shadow = {
  cyan: '0 12px 40px rgba(0,247,255,0.15)',
  pink: '0 12px 40px rgba(255,0,135,0.15)',
  card: '0 4px 24px rgba(0,0,0,0.4)',
};
