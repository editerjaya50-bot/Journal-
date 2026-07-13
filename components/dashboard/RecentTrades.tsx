'use client';

import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Trade } from '@/types/trade';
import { formatCurrency, signedCurrency, pnlColor } from '@/utils/calculateRR';

interface RecentTradesProps {
  trades: Trade[];
}

export default function RecentTrades({ trades }: RecentTradesProps) {
  const recent = [...trades].reverse().slice(0, 6);

  return (
    <Card className="border-border/60 bg-card/50">
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle className="text-lg">Recent Trades</CardTitle>
          <CardDescription>Your latest closed positions</CardDescription>
        </div>
        <button className="text-xs font-medium text-primary hover:underline">
          View all
        </button>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Symbol
                </th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Direction
                </th>
                <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Strategy
                </th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  R:R
                </th>
                <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  P&L
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {recent.map((trade) => (
                <tr key={trade.id} className="group transition-colors hover:bg-secondary/30">
                  <td className="py-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold ${
                          trade.direction === 'BUY'
                            ? 'bg-success/10 text-success ring-1 ring-success/20'
                            : 'bg-destructive/10 text-destructive ring-1 ring-destructive/20'
                        }`}
                      >
                        {trade.direction === 'BUY' ? (
                          <ArrowUpRight className="h-4 w-4" />
                        ) : (
                          <ArrowDownRight className="h-4 w-4" />
                        )}
                      </div>
                      <span className="text-sm font-semibold text-foreground">
                        {trade.symbol}
                      </span>
                    </div>
                  </td>
                  <td className="py-3">
                    <span
                      className={`text-xs font-medium ${
                        trade.direction === 'BUY' ? 'text-success' : 'text-destructive'
                      }`}
                    >
                      {trade.direction}
                    </span>
                  </td>
                  <td className="py-3">
                    <Badge variant="secondary" className="font-normal">
                      {trade.strategy}
                    </Badge>
                  </td>
                  <td className="py-3 text-right">
                    <span
                      className={`text-sm font-medium ${
                        trade.rr >= 0 ? 'text-foreground' : 'text-destructive'
                      }`}
                    >
                      {trade.rr > 0 ? `${trade.rr.toFixed(1)}R` : `${trade.rr.toFixed(1)}R`}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <span className={`text-sm font-semibold ${pnlColor(trade.pnl)}`}>
                      {signedCurrency(trade.pnl)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
