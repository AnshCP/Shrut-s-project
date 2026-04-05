import { strategies } from '@/lib/strategies';
import { StrategyCard } from './StrategyCard';

export function StrategyGrid() {
  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Study Strategies</h2>
        <p className="text-muted-foreground">Master these proven techniques to study more effectively and retain information longer.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {strategies.map((strategy) => (
          <StrategyCard key={strategy.id} strategy={strategy} />
        ))}
      </div>
    </section>
  );
}
