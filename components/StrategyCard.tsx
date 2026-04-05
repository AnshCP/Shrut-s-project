import { Strategy } from '@/lib/strategies';

export function StrategyCard({ strategy }: { strategy: Strategy }) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-[hsl(var(--border))] bg-card p-6 transition-all hover:border-primary hover:shadow-lg hover:shadow-primary/20 dark:hover:shadow-primary/10">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="relative z-10">
        <div className="mb-4 text-4xl">{strategy.icon}</div>
        
        <h3 className="mb-3 text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors">
          {strategy.name}
        </h3>
        
        <p className="text-sm text-muted-foreground leading-relaxed">
          {strategy.description}
        </p>
      </div>
    </div>
  );
}
