'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import type { SessionPerformance } from '@/types/trade';
import { formatCurrency } from '@/utils/calculateRR';

interface SessionChartProps {
  data: SessionPerformance[];
}

const SESSION_COLORS: Record<string, string> = {
  London: 'hsl(var(--primary))',
  'New York': 'hsl(var(--chart-3))',
  Asia: 'hsl(var(--chart-4))',
  Sydney: 'hsl(var(--chart-5))',
};

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 shadow-xl">
      <p className="text-xs font-semibold text-foreground">{label}</p>
      <p className="mt-1 text-sm text-success">{formatCurrency(d.pnl)}</p>
      <p className="text-xs text-muted-foreground">
        {d.trades} trades · {d.winRate}% win rate
      </p>
    </div>
  );
}

export default function SessionChart({ data }: SessionChartProps) {
  return (
    <Card className="border-border/60 bg-card/50">
      <CardHeader>
        <CardTitle className="text-lg">Session Performance</CardTitle>
        <CardDescription>P&L breakdown by trading session</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="hsl(var(--border))"
              strokeOpacity={0.4}
              vertical={false}
            />
            <XAxis
              dataKey="session"
              stroke="hsl(var(--muted-foreground))"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--secondary))' }} />
            <Bar dataKey="pnl" radius={[6, 6, 0, 0]} maxBarSize={60}>
              {data.map((entry) => (
                <Cell key={entry.session} fill={SESSION_COLORS[entry.session]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
