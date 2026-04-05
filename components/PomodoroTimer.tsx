'use client';

import { useState, useEffect } from 'react';

type SessionType = 'work' | 'break';

export function PomodoroTimer() {
  const [sessionType, setSessionType] = useState<SessionType>('work');
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [isRunning, setIsRunning] = useState(false);

  const WORK_TIME = 25 * 60;
  const BREAK_TIME = 5 * 60;

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      // Switch session type
      const newSessionType = sessionType === 'work' ? 'break' : 'work';
      setSessionType(newSessionType);
      setTimeLeft(newSessionType === 'work' ? WORK_TIME : BREAK_TIME);
      
      // Play a notification sound or alert
      if (typeof window !== 'undefined') {
        const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAAB9AAACABAAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj==');
        audio.play().catch(() => {
          // Fallback: use alert if audio fails
          alert(`${newSessionType === 'work' ? 'Time to work!' : 'Break time!'}`);
        });
      }
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, sessionType]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = sessionType === 'work' 
    ? ((WORK_TIME - timeLeft) / WORK_TIME) * 100 
    : ((BREAK_TIME - timeLeft) / BREAK_TIME) * 100;

  const handleReset = () => {
    setIsRunning(false);
    setSessionType('work');
    setTimeLeft(WORK_TIME);
  };

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Pomodoro Timer</h2>
        <p className="text-muted-foreground">Stay focused with the Pomodoro Technique: 25 minutes of work followed by a 5-minute break.</p>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-[hsl(var(--border))] bg-gradient-to-br from-card to-card/80 p-8">
        {/* Background animation */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent opacity-0 group-hover:opacity-100" />
        
        <div className="relative z-10 space-y-8">
          {/* Timer Display */}
          <div className="space-y-4">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary mb-4">
                <span className="text-lg">{sessionType === 'work' ? '💼' : '☕'}</span>
                <span className="font-semibold capitalize">{sessionType} Session</span>
              </div>
            </div>

            <div className="text-center">
              <div className="text-7xl font-bold font-mono text-primary mb-2">
                {formatTime(timeLeft)}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Controls */}
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className="flex-1 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity active:scale-95"
            >
              {isRunning ? '⏸️ Pause' : '▶️ Start'}
            </button>
            
            <button
              onClick={handleReset}
              className="flex-1 px-6 py-3 rounded-lg bg-secondary text-secondary-foreground font-semibold hover:opacity-90 transition-opacity active:scale-95"
            >
              🔄 Reset
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[hsl(var(--border))]">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">25</div>
              <div className="text-sm text-muted-foreground">Work Minutes</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">5</div>
              <div className="text-sm text-muted-foreground">Break Minutes</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
