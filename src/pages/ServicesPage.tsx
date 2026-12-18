import { Link } from 'react-router-dom';
import { Plane, Ship, Truck, Package, Globe2, FileCheck, ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';

const SERVICES = [
  {
    icon: Globe2,
    title: 'International Shipping',
    text: 'Door-to-door international parcel and cargo shipping from the United Kingdom to more than 200 countries and territories, with full documentation support.',
    to: '/international-shipping',
  },
  {
    icon: Package,
    title: 'Courier & Parcel Services',
    text: 'Fast, tracked courier delivery for documents and parcels — express options for urgent items and economical options for everyday sending.',
    to: '/courier-services',
  },
  {
    icon: Plane,
    title: 'Air Freight',
    text: 'Scheduled and priority air cargo for time-critical consignments, with airport-to-airport and door-to-door options.',
    to: '/international-shipping',
  },
  {
    icon: Ship,
    title: 'Sea Freight',
    text: 'Full container load (FCL) and part container load (LCL) ocean freight for commercial goods, vehicles and personal effects.',
    to: '/cargo-freight',
  },
  {
    icon: Truck,
    title: 'Road Freight',
    text: 'UK and European road haulage, groupage and full loads, with cross-border distribution to non-EU destinations.',
    to: '/cargo-freight',
  },
  {
    icon: FileCheck,
    title: 'Freight Forwarding & Customs',
    text: 'End-to-end forwarding management: export documentation, customs clearance, insurance and final-mile delivery.',
    to: '/cargo-freight',
  },
];

export default function ServicesPage() {
  return (
    <div>
      <PageHeader
        title="Our Services"
        subtitle="One partner for parcels, courier, air, sea and road freight — anywhere in the world."
        image="https://images.pexels.com/photos/5025635/pexels-photo-5025635.jpeg?auto=compress&cs=tinysrgb&w=1920"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Services' }]}
      />

      <section className="py-16 sm:py-24">
        <div className="container-app">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <Link
                key={s.title}
                to={s.to}
                className="card group flex flex-col p-8 transition-all hover:-translate-y-1 hover:shadow-card-hover"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy-800 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-navy-800">
                  <s.icon className="h-6 w-6" />
                </span>
                <h2 className="mt-5 text-lg font-bold text-navy-800">{s.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-600">{s.text}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600">
                  Find out more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-16 rounded-3xl bg-navy-800 px-6 py-12 text-center sm:px-14">
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Not sure which service you need?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-white/70">
              Tell us what you are sending and where it is going — our team will recommend the most
              efficient and economical option.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link to="/quote" className="btn-gold">Get a Quote</Link>
              <Link to="/contact" className="btn-outline">Ask Our Team</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
