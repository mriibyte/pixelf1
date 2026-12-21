import type { KerbStyle, ObjectType } from '../types';

export const KERB_STYLE_COLORS: Record<KerbStyle, [string, string]> = {
  redwhite: ['#e02020', '#f4f4f4'],
  bluewhite: ['#1b52e0', '#f4f4f4'],
  yellowblack: ['#e8c11a', '#1a1a1a'],
};

export const OBJECT_COLORS: Record<ObjectType, string> = {
  grandstand: '#f26745',
  building: '#98a59b',
  hotel: '#c8f36a',
  tree: '#7ecb7e',
  adboard: '#f3f0e8',
  bridge: '#e6e2d6',
  tunnel: '#c8f36a',
  water: '#7fb6d9',
  marshal: '#f2c14e',
};
