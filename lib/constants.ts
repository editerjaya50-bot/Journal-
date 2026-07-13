export const APP_NAME = 'TradePilot AI';
export const VERSION = '1.0.0';
export const AUTHOR = 'Jaya';

export const NAV_ITEMS = [
  { label: 'Dashboard', href: '/', icon: 'LayoutDashboard' },
  { label: 'Journal', href: '/journal', icon: 'BookOpen' },
  { label: 'Analytics', href: '/analytics', icon: 'BarChart3' },
  { label: 'AI Coach', href: '/coach', icon: 'Sparkles' },
  { label: 'Settings', href: '/settings', icon: 'Settings' },
] as const;

export const STRATEGIES = [
  'Breakout',
  'Trend Following',
  'Mean Reversion',
  'Support/Resistance',
  'Momentum',
  'Scalping',
  'Swing',
] as const;

export const SESSIONS = ['Asia', 'London', 'New York', 'Sydney'] as const;
