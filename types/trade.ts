export type TradeDirection = 'BUY' | 'SELL';
export type TradeSession = 'Asia' | 'London' | 'New York' | 'Sydney';
export type TradeStatus = 'open' | 'win' | 'loss' | 'breakeven';
export type Emotion = 'confident' | 'neutral' | 'anxious' | 'greedy' | 'fearful' | 'disciplined';

export interface Trade {
  id: string;
  symbol: string;
  direction: TradeDirection;
  entryPrice: number;
  exitPrice: number;
  lotSize: number;
  pnl: number;
  rr: number;
  strategy: string;
  session: TradeSession;
  emotion: Emotion;
  status: TradeStatus;
  note: string;
  screenshot?: string;
  openedAt: string;
  closedAt: string;
}

export interface StatCard {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  icon: string;
}

export interface EquityPoint {
  date: string;
  equity: number;
  pnl: number;
}

export interface SessionPerformance {
  session: TradeSession;
  trades: number;
  winRate: number;
  pnl: number;
}
