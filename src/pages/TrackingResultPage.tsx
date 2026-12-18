import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft, PackageSearch, MapPin, Calendar, Plane, Package, Weight,
  Globe2, CircleCheck, AlertCircle, Loader2, History,
} from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import TrackSearch from '@/components/TrackSearch';
import { trackShipment } from '@/lib/publicApi';
import type { PublicTrackingResult } from '@/lib/types';
import { formatDateTime, formatDate, formatWeight, statusTone, isProgressed } from '@/lib/format';

const MILESTONES = [
  'Shipment Registered',
  'Shipment Picked Up',
  'In Transit',
  'Customs Clearance',
  'Out for Delivery',
  'Successfully Delivered',
];

function milestoneState(current: string, milestone: string): 'done' | 'current' | 'upcoming' | 'exception' {
  if (current === 'Delivery Exception' || current === 'On Hold') {
    if (milestone === MILESTONES[0]) return 'done';
    return 'upcoming';
  }
  const ci = MILESTONES.indexOf(current);
  const mi = MILESTONES.indexOf(milestone);
  if (ci === -1) {
    // status is between milestones; find first milestone at-or-after current position
    const order = [
      'Shipment Registered', 'Processing', 'Shipment Picked Up', 'Departed Origin Facility',
      'In Transit', 'Arrived at Destination Country', 'Customs Clearance', 'Customs Cleared',
      'Out for Delivery', 'Successfully Delivered',
    ];
    const co = order.indexOf(current);
    const mo = order.indexOf(milestone);
    const idx = MILESTONES.indexOf(milestone);
    const anchorOrder = [0, 2, 4, 6, 8, 9];
    const reached = co >= anchorOrder[idx];
    return reached ? 'done' : 'upcoming';
  }
  if (mi < ci) return 'done';
  if (mi === ci) return 'current';
  return 'upcoming';
}

export default function TrackingResultPage() {
  const { trackingNumber } = useParams<{ trackingNumber: string }>();
  const [result, setResult] = useState<PublicTrackingResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!trackingNumber) return;
    setLoading(true);
    setNotFound(false);
    setError(null);
    try {
      const data = await trackShipment(trackingNumber);
      if (!data) {
        setNotFound(true);
        setResult(null);
      } else {
        setResult(data);
      }
    } catch {
      setError('Tracking is temporarily unavailable. Please try again shortly.');
    } finally {
      setLoading(false);
    }
  }, [trackingNumber]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div>
      <PageHeader
        title="Track Your Shipment"
        subtitle="Enter a tracking number to see the latest status and full history of your consignment."
        image="https://images.pexels.com/photos/6572432/pexels-photo-6572432.jpeg?auto=compress&cs=tinysrgb&w=1920"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Track Shipment' }]}
      />

      <section className="bg-mist-100 py-12">
        <div className="container-app max-w-3xl">
          <TrackSearch variant="light" />
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="container-app max-w-5xl">
          {loading && (
            <div className="flex flex-col items-center justify-center gap-3 py-20 text-navy-500">
              <Loader2 className="h-8 w-8 animate-spin text-gold-600" />
              <p className="text-sm">Searching for your shipment…</p>
            </div>
          )}

          {!loading && error && (
            <div className="card mx-auto max-w-xl p-8 text-center">
              <AlertCircle className="mx-auto h-10 w-10 text-amber-500" />
              <h2 className="mt-4 text-lg font-bold text-navy-800">Something went wrong</h2>
              <p className="mt-2 text-sm text-navy-600">{error}</p>
              <button onClick={load} className="btn-navy mt-6">Try again</button>
            </div>
          )}

          {!loading && notFound && (
            <div className="card mx-auto max-w-xl p-8 text-center">
              <PackageSearch className="mx-auto h-10 w-10 text-navy-300" />
              <h2 className="mt-4 text-lg font-bold text-navy-800">Shipment Not Found</h2>
              <p className="mt-2 text-sm text-navy-600">
                We could not find a shipment with the tracking number{' '}
                <span className="font-mono font-semibold">{trackingNumber}</span>. Please check the number
                and try again, or contact our customer service team for assistance.
              </p>
              <Link to="/contact" className="btn-navy mt-6">Contact Support</Link>
            </div>
          )}

          {!loading && result && (
            <div className="animate-fade-in space-y-10">
              {/* Summary card */}
              <div className="overflow-hidden rounded-2xl border border-mist-200 shadow-card">
                <div className="flex flex-col gap-4 bg-navy-800 p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-white/60">
                      Tracking number
                    </p>
                    <p className="mt-1 font-mono text-xl font-bold tracking-wide text-gold-400">
                      {result.tracking_number}
                    </p>
                  </div>
                  <span
                    className={`inline-flex w-fit items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold ${statusTone(
                      result.status,
                    )}`}
                  >
                    {isProgressed(result.status) ? (
                      <CircleCheck className="h-4 w-4" />
                    ) : (
                      <AlertCircle className="h-4 w-4" />
                    )}
                    {result.status}
                  </span>
                </div>

                <div className="grid gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    { icon: Calendar, label: 'Registration date', value: formatDate(result.registered_at) },
                    { icon: MapPin, label: 'Origin', value: [result.origin_city, result.origin_country].filter(Boolean).join(', ') },
                    { icon: Globe2, label: 'Destination country', value: result.destination_country },
                    { icon: MapPin, label: 'Current location', value: result.current_location },
                    { icon: Plane, label: 'Shipping method', value: result.shipping_method },
                    { icon: Package, label: 'Package description', value: result.package_description },
                    { icon: Weight, label: 'Package weight', value: `${formatWeight(result.package_weight_kg)} · ${result.package_count} package${result.package_count === 1 ? '' : 's'}` },
                    { icon: Calendar, label: 'Estimated delivery', value: formatDate(result.estimated_delivery_date) },
                  ].map((item) => (
                    <div key={item.label} className="flex gap-3">
                      <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-navy-400">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-navy-800">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Progress timeline */}
              <div>
                <h2 className="text-xl font-bold text-navy-800">Shipment Progress</h2>
                <div className="card mt-4 overflow-x-auto p-6">
                  <ol className="flex min-w-[640px] items-start">
                    {MILESTONES.map((m, i) => {
                      const state = milestoneState(result.status, m);
                      return (
                        <li key={m} className="relative flex-1">
                          {i < MILESTONES.length - 1 && (
                            <span
                              className={`absolute left-1/2 top-[13px] h-0.5 w-full ${
                                state === 'done' ? 'bg-gold-500' : 'bg-mist-300'
                              }`}
                            />
                          )}
                          <div className="relative flex flex-col items-center text-center">
                            <span
                              className={`flex h-7 w-7 items-center justify-center rounded-full border-2 text-[10px] font-bold transition-colors ${
                                state === 'done'
                                  ? 'border-gold-500 bg-gold-500 text-navy-800'
                                  : state === 'current'
                                    ? 'border-gold-500 bg-white text-gold-600 ring-4 ring-gold-500/20'
                                    : 'border-mist-300 bg-white text-navy-300'
                              }`}
                            >
                              {state === 'done' ? <CircleCheck className="h-4 w-4" /> : i + 1}
                            </span>
                            <span
                              className={`mt-2 max-w-[110px] text-[11px] font-medium leading-tight ${
                                state === 'upcoming' ? 'text-navy-300' : 'text-navy-700'
                              }`}
                            >
                              {m}
                            </span>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </div>

              {/* History */}
              <div>
                <h2 className="flex items-center gap-2 text-xl font-bold text-navy-800">
                  <History className="h-5 w-5 text-gold-600" /> Tracking History
                </h2>
                {result.history.length === 0 ? (
                  <p className="mt-4 text-sm text-navy-600">
                    No tracking updates have been recorded yet. Updates appear here as soon as our team
                    records them.
                  </p>
                ) : (
                  <div className="relative mt-6 space-y-0 border-l-2 border-mist-200 pl-6">
                    {result.history.map((h, i) => (
                      <div key={h.id} className={`relative pb-8 ${i === 0 ? '' : ''}`}>
                        <span
                          className={`absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full border-2 border-white ${
                            i === 0 ? 'bg-gold-500 ring-4 ring-gold-500/20' : 'bg-navy-200'
                          }`}
                        />
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${statusTone(h.status)}`}>
                            {h.status}
                          </span>
                          <span className="text-xs text-navy-400">{formatDateTime(h.occurred_at)}</span>
                        </div>
                        {h.location && (
                          <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-navy-800">
                            <MapPin className="h-3.5 w-3.5 text-gold-600" /> {h.location}
                          </p>
                        )}
                        <p className="mt-1 text-sm text-navy-600">{h.description}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/track"
                className="inline-flex items-center gap-2 text-sm font-semibold text-navy-700 transition-colors hover:text-gold-600"
              >
                <ArrowLeft className="h-4 w-4" /> Track another shipment
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
