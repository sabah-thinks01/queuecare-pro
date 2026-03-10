import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQueueStore } from '@/store/queueStore';
import { DEPARTMENTS, STATUS_LABELS } from '@/types/queue';
import type { Department } from '@/types/queue';

const LiveQueuePage = () => {
  const navigate = useNavigate();
  const { tokens, getNowServing, getQueueByDepartment, getWaitingCount } = useQueueStore();
  const [selectedDept, setSelectedDept] = useState<Department>('OPD');
  const [, setTick] = useState(0);

  // Auto-refresh every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 5000);
    return () => clearInterval(interval);
  }, []);

  const nowServing = getNowServing(selectedDept);
  const queue = getQueueByDepartment(selectedDept);
  const nextFive = queue.slice(0, 5);
  const waitingCount = getWaitingCount(selectedDept);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="border-b border-border px-6 py-4 flex items-center justify-between">
        <button onClick={() => navigate('/')} className="font-display text-2xl font-800 tracking-tight text-foreground">
          Queue<span className="text-primary">Care</span>
        </button>
        <button onClick={() => navigate('/display')} className="text-sm text-muted-foreground hover:text-foreground transition-colors font-display">
          Display Mode →
        </button>
      </header>

      <main className="flex-1 px-6 py-8 max-w-3xl mx-auto w-full">
        {/* Department tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto">
          {DEPARTMENTS.map((dept) => (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept)}
              className={`px-4 py-2 rounded-lg font-display font-600 text-sm transition-colors whitespace-nowrap ${
                selectedDept === dept
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Now Serving */}
        <div className="bg-card border border-border rounded-lg p-8 text-center mb-6 crossfade-enter">
          <p className="text-sm font-display font-600 text-muted-foreground uppercase tracking-wider mb-2">Now Serving</p>
          {nowServing ? (
            <p className="font-display text-7xl font-800 text-accent serve-pulse">{nowServing.token_number}</p>
          ) : (
            <p className="font-display text-2xl text-muted-foreground">No one is being served</p>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-card border border-border rounded-lg p-4 text-center">
            <p className="font-display text-3xl font-700 text-foreground">{waitingCount}</p>
            <p className="text-sm text-muted-foreground">Waiting</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-4 text-center">
            <p className="font-display text-3xl font-700 text-foreground">
              {tokens.filter((t) => t.department === selectedDept && t.status === 'served').length}
            </p>
            <p className="text-sm text-muted-foreground">Served Today</p>
          </div>
        </div>

        {/* Next 5 */}
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-border">
            <h3 className="font-display font-700 text-foreground">Next in Queue</h3>
          </div>
          {nextFive.length > 0 ? (
            <div className="divide-y divide-border">
              {nextFive.map((token, i) => (
                <div key={token.token_id} className="px-6 py-4 flex items-center justify-between crossfade-enter">
                  <div className="flex items-center gap-4">
                    <span className="font-display text-2xl font-700 text-foreground">{token.token_number}</span>
                    <span className="text-sm text-muted-foreground">{token.user_name}</span>
                  </div>
                  <span className={`text-xs font-display font-600 px-3 py-1 rounded-full ${
                    token.status === 'priority'
                      ? 'bg-priority text-priority-foreground'
                      : 'bg-secondary text-secondary-foreground'
                  }`}>
                    {token.status === 'priority' ? 'Priority' : `#${i + 1}`}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-6 py-12 text-center">
              <p className="text-lg text-muted-foreground">The queue is currently empty.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default LiveQueuePage;
