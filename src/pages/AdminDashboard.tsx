import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useQueueStore } from '@/store/queueStore';
import { DEPARTMENTS, AVG_SERVICE_TIME } from '@/types/queue';
import type { Department, Token } from '@/types/queue';
import { toast } from 'sonner';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const {
    tokens,
    callNext,
    markServed,
    skipToken,
    setPriority,
    moveToWaiting,
    undoLast,
    getNowServing,
    getQueueByDepartment,
    getWaitingCount,
  } = useQueueStore();

  const [selectedDept, setSelectedDept] = useState<Department>('OPD');
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);

  const nowServing = getNowServing(selectedDept);
  const queue = getQueueByDepartment(selectedDept);
  const waitingCount = getWaitingCount(selectedDept);
  const servedToday = tokens.filter((t) => t.department === selectedDept && t.status === 'served').length;
  const skippedToday = tokens.filter((t) => t.department === selectedDept && t.status === 'skipped').length;

  const handleCallNext = () => {
    const next = callNext(selectedDept);
    if (next) {
      toast(`Now serving ${next.token_number}`, {
        action: { label: 'Undo', onClick: undoLast },
        duration: 5000,
      });
    } else {
      toast('No tokens waiting in queue.');
    }
  };

  const handleMarkServed = (tokenId: string) => {
    markServed(tokenId);
    toast('Token marked as served.', {
      action: { label: 'Undo', onClick: undoLast },
      duration: 5000,
    });
    setSelectedToken(null);
  };

  const handleSkip = (tokenId: string) => {
    skipToken(tokenId);
    toast('Token skipped.', {
      action: { label: 'Undo', onClick: undoLast },
      duration: 5000,
    });
    setSelectedToken(null);
  };

  const handlePriority = (tokenId: string) => {
    setPriority(tokenId);
    toast('Token set to emergency priority.');
    setSelectedToken(null);
  };

  const handleMoveToWaiting = (tokenId: string) => {
    moveToWaiting(tokenId);
    toast('Token moved back to waiting list.');
    setSelectedToken(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border px-6 py-4 flex items-center justify-between bg-card">
        <button onClick={() => navigate('/')} className="font-display text-2xl font-800 tracking-tight text-foreground">
          Queue<span className="text-primary">Care</span>
          <span className="text-sm font-body text-muted-foreground ml-3">Admin</span>
        </button>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => navigate('/display')}>Display Mode</Button>
          <Button variant="outline" size="sm" onClick={() => navigate('/queue')}>Live Queue</Button>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Left: Navigation & Actions */}
        <aside className="lg:w-64 border-b lg:border-b-0 lg:border-r border-border p-4 bg-card">
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible">
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept}
                onClick={() => { setSelectedDept(dept); setSelectedToken(null); }}
                className={`px-4 py-3 rounded-lg font-display font-600 text-sm text-left transition-colors whitespace-nowrap ${
                  selectedDept === dept
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-secondary text-foreground'
                }`}
              >
                {dept}
                <span className="ml-2 text-xs opacity-70">({getWaitingCount(dept)})</span>
              </button>
            ))}
          </div>

          {/* Quick stats */}
          <div className="mt-6 space-y-3 hidden lg:block">
            <div className="p-3 rounded-lg bg-secondary">
              <p className="text-xs text-muted-foreground">Served Today</p>
              <p className="font-display text-xl font-700 text-foreground">{servedToday}</p>
            </div>
            <div className="p-3 rounded-lg bg-secondary">
              <p className="text-xs text-muted-foreground">Skipped</p>
              <p className="font-display text-xl font-700 text-foreground">{skippedToday}</p>
            </div>
            <div className="p-3 rounded-lg bg-secondary">
              <p className="text-xs text-muted-foreground">Avg Service Time</p>
              <p className="font-display text-xl font-700 text-foreground">{AVG_SERVICE_TIME[selectedDept]} min</p>
            </div>
          </div>
        </aside>

        {/* Center: Queue List */}
        <main className="flex-1 p-6">
          {/* Now Serving banner */}
          <div className="bg-accent text-accent-foreground rounded-lg p-6 mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-display font-600 uppercase tracking-wider opacity-80">Now Serving — {selectedDept}</p>
              {nowServing ? (
                <p className="font-display text-4xl font-800 mt-1">{nowServing.token_number}</p>
              ) : (
                <p className="font-display text-xl mt-1">No active token</p>
              )}
            </div>
            <div className="flex gap-2">
              {nowServing && (
                <Button
                  onClick={() => handleMarkServed(nowServing.token_id)}
                  className="bg-card/20 hover:bg-card/30 text-accent-foreground border-0"
                >
                  Mark Served
                </Button>
              )}
              <Button onClick={handleCallNext} className="bg-primary text-primary-foreground hover:bg-amber-hover">
                Call Next
              </Button>
            </div>
          </div>

          {/* Queue */}
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <h3 className="font-display font-700 text-foreground">Waiting Queue ({waitingCount})</h3>
            </div>
            {queue.length > 0 ? (
              <div className="divide-y divide-border">
                {queue.map((token, i) => (
                  <button
                    key={token.token_id}
                    onClick={() => setSelectedToken(token)}
                    className={`w-full px-6 py-4 flex items-center justify-between text-left hover:bg-secondary/50 transition-colors ${
                      selectedToken?.token_id === token.token_id ? 'bg-secondary' : ''
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-display text-xl font-700 text-foreground">{token.token_number}</span>
                      <div>
                        <p className="text-sm text-foreground">{token.user_name}</p>
                        <p className="text-xs text-muted-foreground">{token.phone_number}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs font-display font-600 px-3 py-1 rounded-full ${
                        token.status === 'priority'
                          ? 'bg-priority text-priority-foreground'
                          : 'bg-secondary text-secondary-foreground'
                      }`}>
                        {token.status === 'priority' ? 'Priority' : `#${i + 1}`}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="px-6 py-12 text-center">
                <p className="text-lg text-muted-foreground">The queue is currently empty.</p>
              </div>
            )}
          </div>

          {/* Skipped / Late patients */}
          {tokens.filter((t) => t.department === selectedDept && t.status === 'skipped').length > 0 && (
            <div className="bg-card border border-border rounded-lg overflow-hidden mt-6">
              <div className="px-6 py-4 border-b border-border">
                <h3 className="font-display font-700 text-foreground">Skipped Patients</h3>
              </div>
              <div className="divide-y divide-border">
                {tokens
                  .filter((t) => t.department === selectedDept && t.status === 'skipped')
                  .map((token) => (
                    <div key={token.token_id} className="px-6 py-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span className="font-display text-xl font-700 text-muted-foreground">{token.token_number}</span>
                        <span className="text-sm text-muted-foreground">{token.user_name}</span>
                      </div>
                      <Button variant="outline" size="sm" onClick={() => handleMoveToWaiting(token.token_id)}>
                        Move to Waiting
                      </Button>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </main>

        {/* Right: Token Details */}
        {selectedToken && (
          <aside className="lg:w-80 border-t lg:border-t-0 lg:border-l border-border p-6 bg-card">
            <h3 className="font-display font-700 text-foreground mb-4">Token Details</h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-muted-foreground">Token Number</p>
                <p className="font-display text-3xl font-800 text-foreground">{selectedToken.token_number}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Patient Name</p>
                <p className="text-foreground">{selectedToken.user_name}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Phone</p>
                <p className="text-foreground">{selectedToken.phone_number}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Department</p>
                <p className="text-foreground">{selectedToken.department}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Status</p>
                <p className="text-foreground capitalize">{selectedToken.status}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Created</p>
                <p className="text-foreground">{selectedToken.created_time.toLocaleTimeString()}</p>
              </div>

              <div className="pt-4 space-y-2">
                <Button onClick={() => handleSkip(selectedToken.token_id)} variant="outline" className="w-full">
                  Skip Token
                </Button>
                <Button onClick={() => handlePriority(selectedToken.token_id)} className="w-full bg-priority text-priority-foreground hover:bg-priority/90">
                  Emergency Priority
                </Button>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
