'use client';

import { Header } from '@/components/Header';
import { StrategyGrid } from '@/components/StrategyGrid';
import { PomodoroTimer } from '@/components/PomodoroTimer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      <main className="mx-auto max-w-7xl px-6 py-12 lg:py-16">
        <div className="mb-12 space-y-2">
          <h1 className="text-5xl lg:text-6xl font-bold text-pretty text-foreground leading-tight">
            Master Your Learning
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Discover proven study strategies and boost your productivity with an integrated Pomodoro timer.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 items-start">
          {/* Left column: Strategies */}
          <div className="lg:col-span-2">
            <StrategyGrid />
          </div>

          {/* Right column: Timer */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <PomodoroTimer />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[hsl(var(--border))] bg-card py-8 mt-16">
        <div className="mx-auto max-w-7xl px-6 text-center text-muted-foreground text-sm">
          <p>SmartStudy — Study smarter, not harder. Master effective learning techniques today.</p>
        </div>
      </footer>
    </div>
  );
}
