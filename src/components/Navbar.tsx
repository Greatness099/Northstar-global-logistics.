import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, PackageSearch, ChevronRight } from 'lucide-react';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Our Services' },
  { to: '/international-shipping', label: 'International Shipping' },
  { to: '/courier-services', label: 'Courier Services' },
  { to: '/cargo-freight', label: 'Cargo & Freight' },
  { to: '/request-delivery', label: 'Request Delivery' },
  { to: '/quote', label: 'Get a Quote' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-gold-500' : 'text-white/80 hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-navy-800/95 backdrop-blur-md border-b border-white/10">
      <div className="container-app flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-500">
            <ChevronRight className="h-5 w-5 text-navy-800 -rotate-90" strokeWidth={3} />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-sm font-bold tracking-wide text-white sm:text-base">
              NORTHSTAR
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-gold-400">
              Global Logistics
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 xl:flex">
          {NAV_LINKS.slice(0, 8).map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass} end={l.to === '/'}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/track"
            className="hidden items-center gap-2 rounded-lg bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-800 transition-all hover:bg-gold-400 hover:shadow-lg hover:shadow-gold-500/25 sm:inline-flex"
          >
            <PackageSearch className="h-4 w-4" />
            Track Shipment
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white hover:bg-white/10 xl:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-navy-800 xl:hidden">
          <nav className="container-app flex flex-col py-3">
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive ? 'bg-white/10 text-gold-400' : 'text-white/85 hover:bg-white/5 hover:text-white'
                  }`
                }
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            ))}
            <Link
              to="/track"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-gold-500 px-4 py-3 text-sm font-semibold text-navy-800"
              onClick={() => setOpen(false)}
            >
              <PackageSearch className="h-4 w-4" />
              Track Shipment
            </Link>
          </nav>
        </div>
      )}
      {location.key === 'default' && null}
    </header>
  );
}
