import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border px-6 py-4 flex items-center justify-between">
        <h1 className="font-display text-2xl font-800 tracking-tight text-foreground">
          Queue<span className="text-primary">Care</span>
        </h1>
        <nav className="flex gap-3">
          <Link to="/admin">
            <Button variant="ghost" size="sm">Admin Dashboard</Button>
          </Link>
          <Link to="/display">
            <Button variant="ghost" size="sm">Display Mode</Button>
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <main className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-2xl text-center">
          <h2 className="font-display text-5xl md:text-6xl font-800 tracking-tight text-foreground leading-tight mb-6">
            Your turn is<br />
            <span className="text-primary">always clear.</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-md mx-auto">
            A calm, transparent queue system for hospitals and clinics. Join via web or SMS from any phone.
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

          {/* SMS Info */}
          <div className="mt-16 p-6 bg-card rounded-lg border border-border max-w-sm mx-auto text-left">
            <p className="font-display font-600 text-foreground mb-2">Using a feature phone?</p>
            <p className="text-muted-foreground text-sm mb-3">
              Send an SMS to join the queue from any phone.
            </p>
            <code className="block bg-secondary px-4 py-3 rounded text-sm font-body text-foreground">
              SMS "JOIN OPD" to +1-XXX-XXX-XXXX
            </code>
          </div>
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
