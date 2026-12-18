import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PackageSearch, Info } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import TrackSearch from '@/components/TrackSearch';

export default function TrackingPage() {
  const [lastSearched] = useState<string | null>(null);

  return (
    <div>
      <PageHeader
        title="Track Shipment"
        subtitle="Follow your parcel, cargo or freight consignment from collection to delivery."
        image="https://images.pexels.com/photos/6572432/pexels-photo-6572432.jpeg?auto=compress&cs=tinysrgb&w=1920"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Track Shipment' }]}
      />

      <section className="py-16 sm:py-20">
        <div className="container-app max-w-3xl">
          <div className="card p-8 sm:p-10">
            <div className="mx-auto mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-800">
              <PackageSearch className="h-7 w-7 text-gold-400" />
            </div>
            <h2 className="text-center font-display text-2xl font-bold text-navy-800">
              Where is my shipment?
            </h2>
            <p className="mx-auto mt-2 max-w-md text-center text-sm text-navy-600">
              Enter the tracking number provided when your shipment was registered. Tracking numbers look
              like <span className="font-mono font-semibold text-navy-800">NSGL-2026-83927451</span>.
            </p>
            <div className="mt-8">
              <TrackSearch variant="light" />
            </div>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-xl border border-navy-100 bg-mist-100 p-5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
            <p className="text-sm text-navy-600">
              Tracking updates appear as our team records them at each milestone. If your tracking number
              is not recognised, please{' '}
              <Link to="/contact" className="font-semibold text-navy-800 underline decoration-gold-500 underline-offset-2">
                contact our support team
              </Link>{' '}
              and we will help you locate your consignment.
            </p>
          </div>

          {lastSearched && null}
        </div>
      </section>
    </div>
  );
}
