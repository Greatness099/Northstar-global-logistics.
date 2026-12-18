import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getSiteSettings } from '@/lib/publicApi';

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/track', label: 'Track Shipment' },
  { to: '/request-delivery', label: 'Request Delivery' },
  { to: '/quote', label: 'Get a Quote' },
  { to: '/contact', label: 'Contact Us' },
];

const SERVICE_LINKS = [
  { to: '/international-shipping', label: 'International Shipping' },
  { to: '/courier-services', label: 'Courier Services' },
  { to: '/cargo-freight', label: 'Cargo & Freight' },
  { to: '/services', label: 'Air Freight' },
  { to: '/services', label: 'Sea Freight' },
  { to: '/services', label: 'Road Freight' },
];

const LEGAL_LINKS = [
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms and Conditions' },
  { to: '/cookie-policy', label: 'Cookie Policy' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [hours, setHours] = useState('');

  useEffect(() => {
    let cancelled = false;
    getSiteSettings().then((rows) => {
      if (cancelled) return;
      setEmail(rows.find((r) => r.setting_key === 'contact_email')?.setting_value ?? 'info@northstargloballogistics.com');
      setPhone(rows.find((r) => r.setting_key === 'contact_phone')?.setting_value ?? '+44 (0) 000 000 0000');
      setHours(rows.find((r) => r.setting_key === 'business_hours')?.setting_value ?? '');
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <footer className="bg-navy-900 text-white">
      <div className="container-app grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-500">
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-navy-800" fill="currentColor">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
              </svg>
            </span>
            <span className="leading-tight">
              <span className="block font-display text-sm font-bold tracking-wide">NORTHSTAR</span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-gold-400">
                Global Logistics
              </span>
            </span>
          </div>
          <p className="mt-4 text-sm italic text-white/70">Connecting the World. Delivering with Confidence.</p>
          <p className="mt-4 text-sm text-white/60">
            Headquartered in the United Kingdom, delivering to destinations worldwide.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-400">Quick Links</h3>
          <ul className="mt-4 space-y-2.5">
            {QUICK_LINKS.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="text-sm text-white/70 transition-colors hover:text-gold-400">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-400">Our Services</h3>
          <ul className="mt-4 space-y-2.5">
            {SERVICE_LINKS.map((l, i) => (
              <li key={`${l.label}-${i}`}>
                <Link to={l.to} className="text-sm text-white/70 transition-colors hover:text-gold-400">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-400">Contact</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/70">
            <li>
              <a href={`mailto:${email}`} className="transition-colors hover:text-gold-400">
                {email}
              </a>
            </li>
            <li>
              <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="transition-colors hover:text-gold-400">
                {phone}
              </a>
            </li>
            {hours && <li className="whitespace-pre-line">{hours}</li>}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-app flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-xs text-white/50">
            &copy; {new Date().getFullYear()} Northstar Global Logistics. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {LEGAL_LINKS.map((l) => (
              <Link key={l.to} to={l.to} className="text-xs text-white/50 transition-colors hover:text-gold-400">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
