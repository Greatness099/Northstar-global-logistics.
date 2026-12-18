import ServiceDetail, { COURIER_IMG } from './ServiceDetail';
import { Package } from 'lucide-react';

export default function CourierServicesPage() {
  return (
    <ServiceDetail
      eyebrow="Express parcels"
      title="Courier Services"
      subtitle="Fast, fully tracked courier delivery for documents and parcels — across the UK and around the world."
      image="https://images.pexels.com/photos/6407553/pexels-photo-6407553.jpeg?auto=compress&cs=tinysrgb&w=1920"
      ctaImage={COURIER_IMG}
      icon={Package}
      intro={[
        'When a document must be signed today or a parcel has to reach a customer this week, our courier service gives you speed without losing visibility. Every item is collected, scanned and tracked from door to door.',
        'We offer same-day and next-day courier options within the United Kingdom, and express international courier delivery to major destinations worldwide through our airline and partner networks.',
        'Couriers are ideal for contracts, legal papers, samples, e-commerce orders and personal parcels — anything that needs careful handling and a clear delivery trail.',
      ]}
      features={[
        { title: 'UK same-day & next-day', text: 'Priority collection and delivery for time-critical documents and parcels within the United Kingdom.' },
        { title: 'International express', text: 'Fast-track courier delivery to major cities worldwide with priority handling at every hub.' },
        { title: 'Proof of delivery', text: 'Recipient signature and delivery confirmation recorded on the tracking history.' },
        { title: 'E-commerce ready', text: 'Regular collections, multiple parcels and returns support for online sellers.' },
        { title: 'Secure handling', text: 'Chain-of-custody scanning at each handover so your items are always accounted for.' },
        { title: 'Flexible collection', text: 'Book a courier collection from your home or office at a time that suits you.' },
      ]}
    />
  );
}
