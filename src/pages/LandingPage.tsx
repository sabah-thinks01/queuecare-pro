import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/Navbar';
import { useQueueStore } from '@/store/queueStore';
import { DEPARTMENTS } from '@/types/queue';
import { UserPlus, Ticket, Clock } from 'lucide-react';

const LandingPage = () => {
  const { getWaitingCount } = useQueueStore();

  const totalWaiting = DEPARTMENTS.reduce((sum, dept) => sum + getWaitingCount(dept), 0);
  const deptCounts = DEPARTMENTS.map((dept) => ({
    dept,
    count: getWaitingCount(dept),
  })).filter((d) => d.count > 0);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="max-w-2xl text-center">
          <h1 className="font-display text-5xl md:text-6xl font-800 tracking-tight text-foreground leading-tight mb-4">
            Skip the line.<br />
            <span className="text-primary">Not the care.</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-10 max-w-md mx-auto">
            Designed for hospitals that respect their patients' time.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/generate">
              <Button size="lg" className="text-lg px-8 py-6 font-display font-600">
                Join Queue
              </Button>
            </Link>
            <Link to="/queue">
              <Button variant="outline" size="lg" className="text-lg px-8 py-6 font-display font-600">
                View Live Queue
              </Button>
            </Link>
          </div>
        </div>

        {/* Live Patient Count Banner */}
        {totalWaiting > 0 && (
          <div className="mt-10 w-full max-w-lg bg-card border border-border rounded-lg px-6 py-4 text-center animate-fade-in">
            <p className="font-display font-700 text-foreground text-lg">
              🏥 Currently <span className="text-primary">{totalWaiting}</span> {totalWaiting === 1 ? 'patient' : 'patients'} waiting
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              {deptCounts.map((d) => `${d.count} in ${d.dept}`).join(' · ')}
            </p>
          </div>
        )}

        {/* How It Works */}
        <section className="mt-16 mb-12 w-full max-w-2xl">
          <h2 className="font-display text-2xl font-700 text-foreground text-center mb-8">How it works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: UserPlus, title: 'Join', desc: 'Enter your name and pick a department — web or SMS.' },
              { icon: Ticket, title: 'Get Token', desc: 'Receive a unique token number with estimated wait.' },
              { icon: Clock, title: 'Wait for Your Number', desc: 'Track your position live. We alert you when it\'s close.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-card border border-border rounded-lg p-6 text-center">
                <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="text-primary" size={24} />
                </div>
                <h3 className="font-display font-700 text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SMS Info */}
        <div className="mb-12 p-6 bg-card rounded-lg border border-border max-w-sm mx-auto text-left">
          <p className="font-display font-600 text-foreground mb-2">Using a feature phone?</p>
          <p className="text-muted-foreground text-sm mb-3">
            Send an SMS to join the queue from any phone.
          </p>
          <p className="block bg-secondary px-4 py-3 rounded text-sm font-body text-muted-foreground italic">
            Contact your hospital for the SMS number
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-4 text-center text-sm text-muted-foreground">
        QueueCare — Queue management for healthcare facilities
      </footer>
    </div>
  );
};

export default LandingPage;
