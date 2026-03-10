import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useQueueStore } from '@/store/queueStore';
import { DEPARTMENTS } from '@/types/queue';
import type { Department } from '@/types/queue';

const DisplayScreen = () => {
  const { getNowServing, getQueueByDepartment, getWaitingCount } = useQueueStore();
  const [, setTick] = useState(0);

  // Auto-refresh every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 3000);
    return () => clearInterval(interval);
  }, []);

  // Cycle through departments every 10 seconds if desired, or show all
  const [activeDept, setActiveDept] = useState<Department | 'all'>('all');

  const departments = activeDept === 'all' ? DEPARTMENTS : [activeDept];

  return (
    <div className="min-h-screen bg-foreground text-background p-8 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-4xl font-800 tracking-tight">
          Queue<span className="text-primary">Care</span>
        </h1>
        <div className="flex gap-2">
          <button
            onClick={() => setActiveDept('all')}
            className={`px-4 py-2 rounded-lg font-display font-600 text-sm transition-colors ${
              activeDept === 'all' ? 'bg-primary text-primary-foreground' : 'bg-background/10 text-background hover:bg-background/20'
            }`}
          >
            All
          </button>
          {DEPARTMENTS.map((dept) => (
            <button
              key={dept}
              onClick={() => setActiveDept(dept)}
              className={`px-4 py-2 rounded-lg font-display font-600 text-sm transition-colors ${
                activeDept === dept ? 'bg-primary text-primary-foreground' : 'bg-background/10 text-background hover:bg-background/20'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* Queue boards */}
      <div className={`flex-1 grid gap-6 ${departments.length > 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
        {departments.map((dept) => {
          const nowServing = getNowServing(dept);
          const queue = getQueueByDepartment(dept);
          const nextFive = queue.slice(0, 5);
          const waitingCount = getWaitingCount(dept);

          return (
            <div key={dept} className="bg-background/5 rounded-xl p-6 border border-background/10 flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-2xl font-700">{dept}</h2>
                <span className="text-sm text-background/60 font-display">{waitingCount} waiting</span>
              </div>

              {/* Now Serving */}
              <div className="text-center py-6 mb-4">
                <p className="text-sm font-display font-600 text-background/60 uppercase tracking-wider mb-2">Now Serving</p>
                {nowServing ? (
                  <p className="font-display text-8xl font-800 text-primary serve-pulse">{nowServing.token_number}</p>
                ) : (
                  <p className="font-display text-3xl text-background/40">—</p>
                )}
              </div>

              {/* Next tokens */}
              <div className="flex-1">
                <p className="text-xs font-display font-600 text-background/40 uppercase tracking-wider mb-3">Next</p>
                {nextFive.length > 0 ? (
                  <div className="space-y-2">
                    {nextFive.map((token, i) => (
                      <div
                        key={token.token_id}
                        className={`flex items-center justify-between px-4 py-3 rounded-lg ${
                          i === 0 ? 'bg-background/10' : 'bg-background/5'
                        } crossfade-enter`}
                      >
                        <span className="font-display text-2xl font-700">{token.token_number}</span>
                        <span className={`text-xs font-display font-600 px-2 py-1 rounded ${
                          token.status === 'priority' ? 'bg-alert text-background' : 'text-background/50'
                        }`}>
                          {token.status === 'priority' ? 'PRIORITY' : token.user_name}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-background/30 text-center py-4">No tokens waiting</p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="mt-6 flex items-center justify-between text-sm text-background/30 font-display">
        <Link to="/" className="hover:text-background/60 transition-colors">← Back to Home</Link>
        <span>Auto-refreshing • QueueCare Hospital Display</span>
      </div>
    </div>
  );
};

export default DisplayScreen;
