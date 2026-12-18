import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function ContactInfo() {
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      <a
        href="mailto:info@northstargloballogistics.com"
        className="card group flex items-start gap-4 p-6 transition-all hover:shadow-card-hover"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-800 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-navy-800">
          <Mail className="h-5 w-5" />
        </span>
        <span>
          <span className="block text-sm font-semibold text-navy-800">Email us</span>
          <span className="mt-1 block break-all text-sm text-navy-600">
            info@northstargloballogistics.com
          </span>
        </span>
      </a>
      <a href="tel:+440000000000" className="card group flex items-start gap-4 p-6 transition-all hover:shadow-card-hover">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-800 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-navy-800">
          <Phone className="h-5 w-5" />
        </span>
        <span>
          <span className="block text-sm font-semibold text-navy-800">Call us</span>
          <span className="mt-1 block text-sm text-navy-600">+44 (0) 000 000 0000</span>
        </span>
      </a>
      <div className="card flex items-start gap-4 p-6">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-800 text-gold-400">
          <MapPin className="h-5 w-5" />
        </span>
        <span>
          <span className="block text-sm font-semibold text-navy-800">Headquarters</span>
          <span className="mt-1 block text-sm text-navy-600">United Kingdom — serving customers worldwide</span>
        </span>
      </div>
      <div className="card flex items-start gap-4 p-6 sm:col-span-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-800 text-gold-400">
          <Clock className="h-5 w-5" />
        </span>
        <span>
          <span className="block text-sm font-semibold text-navy-800">Business hours</span>
          <span className="mt-1 block text-sm text-navy-600">
            Monday – Friday: 09:00 – 18:00 (GMT) &middot; Saturday: 09:00 – 13:00 (GMT) &middot; Sunday: Closed
          </span>
        </span>
      </div>
    </div>
  );
}
