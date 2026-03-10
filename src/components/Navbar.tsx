import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Generate Token', path: '/generate' },
  { label: 'Live Queue', path: '/queue' },
  { label: 'Admin Dashboard', path: '/admin' },
  { label: 'Hospital Display', path: '/display' },
];

const Navbar = () => {
  const { pathname } = useLocation();

  return (
    <nav className="border-b border-border bg-card px-4 sm:px-6 py-3 flex items-center justify-between gap-4 overflow-x-auto">
      <Link to="/" className="font-display text-2xl font-800 tracking-tight text-foreground shrink-0">
        Queue<span className="text-primary">Care</span>
      </Link>
      <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto">
        {NAV_ITEMS.map(({ label, path }) => (
          <Link
            key={path}
            to={path}
            className={cn(
              'px-3 py-1.5 rounded-md text-sm font-display font-600 whitespace-nowrap transition-colors',
              pathname === path
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
            )}
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
