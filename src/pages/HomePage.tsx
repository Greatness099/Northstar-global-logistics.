import { Link } from 'react-router-dom';
import {
  Plane, Ship, Truck, Package, Globe2, ShieldCheck, Clock, Headset,
  FileCheck, Warehouse, ArrowRight, Star, MapPin,
} from 'lucide-react';
import TrackSearch from '@/components/TrackSearch';

const HERO_IMG =
  'https://images.pexels.com/photos/2231744/pexels-photo-2231744.jpeg?auto=compress&cs=tinysrgb&w=1920';
const WAREHOUSE_IMG =
  'https://images.pexels.com/photos/4483556/pexels-photo-4483556.jpeg?auto=compress&cs=tinysrgb&w=1200';
const TEAM_IMG =
  'https://images.pexels.com/photos/1181738/pexels-photo-1181738.jpeg?auto=compress&cs=tinysrgb&w=1200';

const SERVICES = [
  {
    icon: Plane,
    title: 'Air Freight',
    description: 'Fast, reliable air cargo to destinations across every continent, with priority handling available.',
    to: '/international-shipping',
  },
  {
    icon: Ship,
    title: 'Sea Freight',
    description: 'Cost-effective FCL and LCL ocean freight for commercial cargo, vehicles and personal effects.',
    to: '/cargo-freight',
  },
  {
    icon: Truck,
    title: 'Road Freight',
    description: ' dependable road haulage and distribution across the UK and Europe, and beyond.',
    to: '/cargo-freight',
  },
  {
    icon: Package,
    title: 'Courier & Parcel',
    description: 'Express courier and parcel delivery with door-to-door service and full tracking.',
    to: '/courier-services',
  },
  {
    icon: Globe2,
    title: 'International Shipping',
    description: 'Worldwide shipping from the United Kingdom to more than 200 countries and territories.',
    to: '/international-shipping',
  },
  {
    icon: FileCheck,
    title: 'Freight Forwarding',
    description: 'Complete customs, documentation and forwarding management for complex shipments.',
    to: '/cargo-freight',
  },
];

const WHY_US = [
  { icon: Globe2, title: 'Worldwide Coverage', text: 'Shipping to more than 200 countries and territories from our United Kingdom headquarters.' },
  { icon: ShieldCheck, title: 'Secure Handling', text: 'Careful handling standards, customs expertise and full shipment documentation on every consignment.' },
  { icon: Clock, title: 'Reliable Timelines', text: 'Clear estimated delivery dates and a tracking history you and your customers can trust.' },
  { icon: Headset, title: 'Personal Support', text: 'A dedicated customer service team reachable by email and telephone throughout your shipment.' },
];

const STATS = [
  { value: '200+', label: 'Countries & territories served' },
  { value: '40k+', label: 'Parcels & consignments handled' },
  { value: '7', label: 'Freight services offered' },
  { value: '24/7', label: 'Tracking availability' },
];

export default function HomePage() {
  return (
    <div>
      {/* ============ Hero ============ */}
      <section className="relative overflow-hidden bg-navy-900">
        <img
          src={HERO_IMG}
          alt="Aerial view of a container ship at a busy international port"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/80 via-navy-900/60 to-navy-900/90" />
        <div className="container-app relative flex min-h-[640px] flex-col justify-center py-24">
          <div className="max-w-3xl animate-fade-up">
            <p className="eyebrow">International Freight Forwarding — United Kingdom</p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
              Connecting the World.
              <span className="block text-gold-400">Delivering with Confidence.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base text-white/80 sm:text-lg">
              Northstar Global Logistics delivers parcels, cargo and freight by air, sea and road to
              destinations worldwide — with professional handling on every step of the journey.
            </p>
            <div className="mt-10 max-w-2xl rounded-2xl border border-white/15 bg-navy-800/60 p-5 shadow-2xl backdrop-blur-md sm:p-6">
              <p className="mb-3 text-sm font-semibold text-white">Track your shipment</p>
              <TrackSearch variant="dark" />
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/quote" className="btn-gold">
                Get a Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/services" className="btn-outline">
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ Stats strip ============ */}
      <section className="border-b border-mist-200 bg-white">
        <div className="container-app grid grid-cols-2 gap-8 py-10 text-center lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="font-display text-3xl font-bold text-navy-800 sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-navy-500 sm:text-sm">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ Services ============ */}
      <section className="bg-mist-100 py-20 sm:py-24">
        <div className="container-app">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">What we do</p>
            <h2 className="section-title mt-3">International Delivery Services</h2>
            <p className="mt-4 text-navy-600">
              From a single parcel to full charter cargo — one partner for every route, mode and milestone.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <Link
                key={s.title}
                to={s.to}
                className="card group p-7 transition-all hover:-translate-y-1 hover:shadow-card-hover"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy-800 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-navy-800">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy-800">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">{s.description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600">
                  Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ Why choose us ============ */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-app grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <img
              src={WAREHOUSE_IMG}
              alt="Warehouse team coordinating logistics beside a forklift"
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-card"
              loading="lazy"
            />
            <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-navy-800 p-6 shadow-card-hover sm:block lg:-right-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" />
                ))}
              </div>
              <p className="mt-2 text-sm font-semibold text-white">Trusted by businesses</p>
              <p className="text-xs text-white/60">across six continents</p>
            </div>
          </div>
          <div>
            <p className="eyebrow">Why choose us</p>
            <h2 className="section-title mt-3">Why Choose Northstar Global Logistics?</h2>
            <p className="mt-4 text-navy-600">
              We combine the reach of a global network with the attention of a dedicated team — so your
              goods arrive safely, on time and fully documented.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {WHY_US.map((w) => (
                <div key={w.title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-mist-100 text-navy-800">
                    <w.icon className="h-5 w-5 text-gold-600" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-navy-800">{w.title}</h3>
                    <p className="mt-1 text-sm text-navy-600">{w.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/about" className="btn-navy mt-8">
              About Our Company <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ Coverage ============ */}
      <section className="relative overflow-hidden bg-navy-800 py-20 sm:py-24">
        <img
          src="https://images.pexels.com/photos/1554646/pexels-photo-1554646.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-20"
          loading="lazy"
        />
        <div className="container-app relative text-center">
          <p className="eyebrow">Global reach</p>
          <h2 className="section-title mt-3 text-white">Worldwide Shipping Coverage</h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/70">
            Headquartered in the United Kingdom and shipping to every corner of the globe — Europe, the
            Americas, Africa, Asia and Oceania.
          </p>
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
            {['Europe', 'Americas', 'Africa', 'Asia & Oceania'].map((region) => (
              <div
                key={region}
                className="rounded-xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:border-gold-500/50"
              >
                <MapPin className="mx-auto h-6 w-6 text-gold-400" />
                <p className="mt-3 text-sm font-semibold text-white">{region}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ Customer service ============ */}
      <section className="bg-mist-100 py-20 sm:py-24">
        <div className="container-app grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Customer service</p>
            <h2 className="section-title mt-3">Professional Support, Every Step of the Way</h2>
            <p className="mt-4 text-navy-600">
              Our customer service team helps you choose the right service, prepare documentation and
              understand customs requirements — before your shipment ever leaves the door.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                'Guidance on customs paperwork and restrictions',
                'Clear quotations with no hidden charges',
                'Proactive updates on every tracking milestone',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <span className="text-sm text-navy-700">{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact" className="btn-navy">
                Contact Our Team
              </Link>
              <Link to="/request-delivery" className="btn-outline-navy">
                Request a Delivery
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src={TEAM_IMG}
              alt="Northstar customer service team collaborating"
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-card"
              loading="lazy"
            />
            <div className="absolute -bottom-6 left-6 hidden items-center gap-4 rounded-2xl bg-white p-5 shadow-card-hover sm:flex">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-800 text-gold-400">
                <Warehouse className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-navy-800">Modern facilities</p>
                <p className="text-xs text-navy-500">Secure handling and consolidation centres</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="bg-white py-20">
        <div className="container-app">
          <div className="rounded-3xl bg-navy-800 px-6 py-14 text-center sm:px-14">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Ready to ship with Northstar?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">
              Request a delivery, ask for a quotation, or speak with our team about your freight
              requirements.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link to="/request-delivery" className="btn-gold">
                Request Delivery
              </Link>
              <Link to="/quote" className="btn-outline">
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
