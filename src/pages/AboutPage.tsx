import { Link } from 'react-router-dom';
import { Globe2, ShieldCheck, Users, Target, ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';

const VALUES = [
  { icon: Globe2, title: 'Global Reach', text: 'From the United Kingdom to more than 200 countries and territories.' },
  { icon: ShieldCheck, title: 'Integrity', text: 'Honest quotations, careful handling and accurate tracking information.' },
  { icon: Users, title: 'Customer Focus', text: 'A named team that knows your shipments, not a call centre.' },
  { icon: Target, title: 'Reliability', text: 'Clear timelines and proactive updates at every milestone.' },
];

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        title="About Northstar Global Logistics"
        subtitle="Connecting the World. Delivering with Confidence."
        image="https://images.pexels.com/photos/27402391/pexels-photo-27402391.jpeg?auto=compress&cs=tinysrgb&w=1920"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      <section className="py-16 sm:py-24">
        <div className="container-app grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Who we are</p>
            <h2 className="section-title mt-3">A United Kingdom freight partner with a worldwide reach</h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-navy-600 sm:text-base">
              <p>
                Northstar Global Logistics is an international logistics and freight forwarding company
                headquartered in the United Kingdom. We arrange the movement of parcels, courier items and
                commercial cargo by air, sea and road — for private customers and businesses alike.
              </p>
              <p>
                Every consignment we handle is registered, tracked and supported by a real operations
                team. From a single envelope to a full container load, we plan the route, prepare the
                documentation and keep you informed until delivery is complete.
              </p>
              <p>
                Our promise is simple: clear quotations, careful handling and tracking information you can
                trust — because every update is recorded by our team as your shipment moves.
              </p>
            </div>
            <Link to="/quote" className="btn-gold mt-8">
              Request a Quotation <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <img
            src="https://images.pexels.com/photos/27490332/pexels-photo-27490332.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Cargo aircraft being loaded at an airport"
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-card"
            loading="lazy"
          />
        </div>
      </section>

      <section className="bg-mist-100 py-16 sm:py-24">
        <div className="container-app">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Our values</p>
            <h2 className="section-title mt-3">What We Stand For</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <div key={v.title} className="card p-7 text-center transition-all hover:shadow-card-hover">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-navy-800 text-gold-400">
                  <v.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-base font-bold text-navy-800">{v.title}</h3>
                <p className="mt-2 text-sm text-navy-600">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
