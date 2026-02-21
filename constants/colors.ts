export type ThemeMode = 'light' | 'dark' | 'night';

export interface Theme {
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textSecondary: string;
  accent: string;
  accentLight: string;
  accentDark: string;
  border: string;
  counterBg: string;
  counterRing: string;
  counterRingTrack: string;
  malaGold: string;
  tabBar: string;
  tabBarBorder: string;
  tabBarInactive: string;
  statusBar: 'dark' | 'light';
  cardShadow: string;
}

export const themes: Record<ThemeMode, Theme> = {
  light: {
    background: '#FFF8F0',
    surface: '#FFFFFF',
    surfaceAlt: '#FFF0E0',
    text: '#2D1B00',
    textSecondary: '#8B6914',
    accent: '#E8870E',
    accentLight: '#FFB347',
    accentDark: '#C46A00',
    border: '#F0DCC0',
    counterBg: '#FFF5E6',
    counterRing: '#E8870E',
    counterRingTrack: '#FFE4B5',
    malaGold: '#DAA520',
    tabBar: '#FFFFFF',
    tabBarBorder: '#F0DCC0',
    tabBarInactive: '#C4A060',
    statusBar: 'dark',
    cardShadow: 'rgba(200, 150, 50, 0.12)',
  },
  dark: {
    background: '#0F0A1A',
    surface: '#1A1228',
    surfaceAlt: '#241A38',
    text: '#F5E6D0',
    textSecondary: '#B8996E',
    accent: '#FFB347',
    accentLight: '#FFD080',
    accentDark: '#E8870E',
    border: '#2A1F3D',
    counterBg: '#1A1228',
    counterRing: '#FFB347',
    counterRingTrack: '#2A1F3D',
    malaGold: '#FFD700',
    tabBar: '#1A1228',
    tabBarBorder: '#2A1F3D',
    tabBarInactive: '#6B5A7E',
    statusBar: 'light',
    cardShadow: 'rgba(0, 0, 0, 0.3)',
  },
  night: {
    background: '#0A0505',
    surface: '#1A0E0E',
    surfaceAlt: '#251414',
    text: '#E8C8A0',
    textSecondary: '#8B6B4A',
    accent: '#C45C2C',
    accentLight: '#E87040',
    accentDark: '#8B3A1A',
    border: '#2A1515',
    counterBg: '#1A0E0E',
    counterRing: '#C45C2C',
    counterRingTrack: '#2A1515',
    malaGold: '#C49A20',
    tabBar: '#1A0E0E',
    tabBarBorder: '#2A1515',
    tabBarInactive: '#5A3A3A',
    statusBar: 'light',
    cardShadow: 'rgba(0, 0, 0, 0.4)',
  },
};

export default themes;
