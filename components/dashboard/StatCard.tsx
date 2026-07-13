import { TrendingUp, TrendingDown, Minus, type LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatCardProps {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  icon: LucideIcon;
  accent?: 'primary' | 'success' | 'destructive' | 'warning';
}

const accentMap = {
  primary: 'bg-primary/10 text-primary ring-primary/20',
  success: 'bg-success/10 text-success ring-success/20',
  destructive: 'bg-destructive/10 text-destructive ring-destructive/20',
  warning: 'bg-warning/10 text-warning ring-warning/20',
};

const trendIcon = {
  up: TrendingUp,
  down: TrendingDown,
  neutral: Minus,
};

const trendColor = {
  up: 'text-success',
  down: 'text-destructive',
  neutral: 'text-muted-foreground',
};

export default function StatCard({
  label,
  value,
  change,
  trend,
  icon: Icon,
  accent = 'primary',
}: StatCardProps) {
  const TrendIcon = trendIcon[trend];

  return (
    <Card className="group relative overflow-hidden border-border/60 bg-card/50 p-5 transition-all duration-300 hover:border-border hover:shadow-lg hover:shadow-primary/5">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {label}
          </p>
          <p className="text-2xl font-bold tracking-tight text-foreground">
            {value}
          </p>
        </div>
        <div
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-xl ring-1 transition-transform duration-300 group-hover:scale-110',
            accentMap[accent]
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div className="mt-3 flex items-center gap-1.5">
        <TrendIcon className={cn('h-3.5 w-3.5', trendColor[trend])} />
        <span className={cn('text-xs font-medium', trendColor[trend])}>
          {change}
        </span>
        <span className="text-xs text-muted-foreground/60">vs last period</span>
      </div>
    </Card>
  );
}
