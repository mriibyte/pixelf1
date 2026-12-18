import type { LiveryConfig } from '../types';
import type { DriverPersonality } from './racingLine';

export interface RosterEntry {
  name: string;
  number: string;
  team: string;
  livery: LiveryConfig;
  personality: DriverPersonality;
}

function livery(
  team: string,
  driver: string,
  num: string,
  primary: string,
  secondary: string,
  accent: string,
  pattern: LiveryConfig['pattern'],
): LiveryConfig {
  return { teamName: team, driverName: driver, number: num, primary, secondary, accent, pattern };
}

export const ROSTER: RosterEntry[] = [
  {
    name: 'V. ROSSI',
    personality: 'aggressive',
    number: '16',
    team: 'Scuderia Rosso',
    livery: livery('Scuderia Rosso', 'V. ROSSI', '16', '#e0362c', '#1a1012', '#ffd447', 'stripes'),
  },
  {
    name: 'K. TANAKA',
    personality: 'smooth',
    number: '23',
    team: 'Scuderia Rosso',
    livery: livery('Scuderia Rosso', 'K. TANAKA', '23', '#f0f0f5', '#c22a22', '#1a1a22', 'twotone'),
  },
  {
    name: 'L. MOREAU',
    personality: 'balanced',
    number: '4',
    team: 'Azure GP',
    livery: livery('Azure GP', 'L. MOREAU', '4', '#2158e0', '#0a1226', '#7be0ff', 'swoop'),
  },
  {
    name: 'M. SILVA',
    personality: 'defensive',
    number: '31',
    team: 'Azure GP',
    livery: livery('Azure GP', 'M. SILVA', '31', '#0f1a3c', '#2f7dff', '#ffffff', 'block'),
  },
  {
    name: 'J. OKAFOR',
    personality: 'aggressive',
    number: '11',
    team: 'Verdant Racing',
    livery: livery('Verdant Racing', 'J. OKAFOR', '11', '#1fa564', '#0a2418', '#d9ff7a', 'swoop'),
  },
  {
    name: 'A. PETROV',
    personality: 'smooth',
    number: '77',
    team: 'Verdant Racing',
    livery: livery('Verdant Racing', 'A. PETROV', '77', '#b7e86b', '#175c3a', '#12200f', 'twotone'),
  },
  {
    name: 'S. NIELSEN',
    personality: 'defensive',
    number: '3',
    team: 'Solaris Motorsport',
    livery: livery('Solaris Motorsport', 'S. NIELSEN', '3', '#ffc02e', '#26200f', '#ff5c33', 'stripes'),
  },
  {
    name: 'D. HADDAD',
    personality: 'opportunistic',
    number: '44',
    team: 'Solaris Motorsport',
    livery: livery('Solaris Motorsport', 'D. HADDAD', '44', '#f2762c', '#20222c', '#ffe9b0', 'block'),
  },
  {
    name: 'T. BRANDT',
    personality: 'balanced',
    number: '5',
    team: 'Nightfall Racing',
    livery: livery('Nightfall Racing', 'T. BRANDT', '5', '#7a4ddb', '#14101f', '#ff5ce1', 'twotone'),
  },
];
