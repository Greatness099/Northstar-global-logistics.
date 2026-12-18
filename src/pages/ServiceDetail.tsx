import type { LucideIcon } from 'lucide-react';
import { Plane, Ship, Truck, Package, Globe2, FileCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '@/components/PageHeader';

interface Feature {
  title: string;
  text: string;
}

interface ServiceDetailProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  icon: LucideIcon;
  intro: string[];
  features: Feature[];
  ctaImage: string;
}

export default function ServiceDetail({
  eyebrow, title, subtitle, image, icon: Icon, intro, features, ctaImage,
}: ServiceDetailProps) {
  return (
    <div>
      <PageHeader
        title={title}
        subtitle={subtitle}
        image={image}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Services', to: '/services' }, { label: title }]}
      />

      <section className="py-16 sm:py-24">
        <div className="container-app grid gap-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="section-title mt-3">
              {title} <span className="text-gold-600">expertise</span>
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-navy-600 sm:text-base">
              {intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/quote" className="btn-gold">Get a Quote</Link>
              <Link to="/request-delivery" className="btn-outline-navy">Request Delivery</Link>
            </div>
          </div>
          <img src={ctaImage} alt={title} className="aspect-[4/3] w-full rounded-2xl object-cover shadow-card" loading="lazy" />
        </div>
      </section>

      <section className="bg-mist-100 py-16 sm:py-24">
        <div className="container-app">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy-800 text-gold-400">
              <Icon className="h-6 w-6" />
            </span>
            <h2 className="section-title">What&apos;s Included</h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="card p-7 transition-all hover:shadow-card-hover">
                <span className="block h-1 w-10 rounded-full bg-gold-500" />
                <h3 className="mt-4 text-base font-bold text-navy-800">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export const AIR_IMG =
  'https://images.pexels.com/photos/9749472/pexels-photo-9749472.jpeg?auto=compress&cs=tinysrgb&w=1600';
export const SEA_IMG =
  'https://images.pexels.com/photos/16229885/pexels-photo-16229885.jpeg?auto=compress&cs=tinysrgb&w=1600';
export const ROAD_IMG =
  'https://images.pexels.com/photos/6169129/pexels-photo-6169129.jpeg?auto=compress&cs=tinysrgb&w=1600';
export const COURIER_IMG =
  'https://images.pexels.com/photos/5025638/pexels-photo-5025638.jpeg?auto=compress&cs=tinysrgb&w=1600';
export const SHIP_IMG =
  'https://images.pexels.com/photos/1554646/pexels-photo-1554646.jpeg?auto=compress&cs=tinysrgb&w=1600';
export const CUSTOMS_IMG =
  'https://images.pexels.com/photos/4487445/pexels-photo-4487445.jpeg?auto=compress&cs=tinysrgb&w=1600';

export const SERVICE_ICONS = { Plane, Ship, Truck, Package, Globe2, FileCheck };
