import { DollarSign, Target, Percent, Activity } from 'lucide-react';
import DashboardShell from '@/components/layout/DashboardShell';
import StatCard from '@/components/dashboard/StatCard';
import EquityChart from '@/components/dashboard/EquityChart';
import SessionChart from '@/components/dashboard/SessionChart';
import RecentTrades from '@/components/dashboard/RecentTrades';
import { mockTrades, getStats, equityCurve, sessionPerformance } from '@/lib/mock-data';
import { formatCurrency, signedCurrency } from '@/utils/calculateRR';

export default function Home() {
  const stats = getStats(mockTrades);

  return (
    <DashboardShell>
      <div className="space-y-6">
        {/* Page header */}
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Welcome back, Jaya. Here's your trading performance overview.
          </p>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Net P&L"
            value={signedCurrency(stats.totalPnl)}
            change="+12.4%"
            trend="up"
            icon={DollarSign}
            accent="success"
          />
          <StatCard
            label="Win Rate"
            value={`${stats.winRate.toFixed(1)}%`}
            change={`${stats.wins}W / ${stats.losses}L`}
            trend="up"
            icon={Percent}
            accent="primary"
          />
          <StatCard
            label="Profit Factor"
            value={stats.profitFactor.toFixed(2)}
            change="+0.32"
            trend="up"
            icon={Activity}
            accent="warning"
          />
          <StatCard
            label="Avg R:R"
            value={`${stats.avgRR.toFixed(2)}R`}
            change="-0.1R"
            trend="down"
            icon={Target}
            accent="destructive"
          />
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <EquityChart data={equityCurve} />
          </div>
          <div>
            <SessionChart data={sessionPerformance} />
          </div>
        </div>

        {/* Recent trades */}
        <RecentTrades trades={mockTrades} />
      </div>
    </DashboardShell>
  );
}
