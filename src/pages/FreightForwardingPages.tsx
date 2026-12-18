import ServiceDetail, { CUSTOMS_IMG, SHIP_IMG } from './ServiceDetail';
import { FileCheck, Ship } from 'lucide-react';

export function FreightForwardingPage() {
  return (
    <ServiceDetail
      eyebrow="End-to-end freight"
      title="Cargo & Freight Forwarding"
      subtitle="Complete freight forwarding: air, sea and road cargo managed end-to-end, including customs clearance."
      image="https://images.pexels.com/photos/1554646/pexels-photo-1554646.jpeg?auto=compress&cs=tinysrgb&w=1920"
      ctaImage={CUSTOMS_IMG}
      icon={FileCheck}
      intro={[
        'International freight involves more than transport: export declarations, import duties, packing standards, insurance and final-mile delivery all need to be coordinated. As freight forwarders, we take responsibility for the whole chain.',
        'We plan the optimal route and mode for your cargo, book the carriers, prepare the documentation and manage customs on both sides of the border. You deal with one company and one point of contact.',
        'Our forwarding services suit commercial importers and exporters, online businesses shipping internationally, and private customers moving personal belongings overseas.',
      ]}
      features={[
        { title: 'Route planning', text: 'Air, sea and road options compared for cost, speed and reliability.' },
        { title: 'Customs clearance', text: 'Import and export declarations handled by experienced customs staff.' },
        { title: 'Documentation', text: 'Commercial invoices, packing lists, certificates of origin and letters of instruction.' },
        { title: 'Cargo insurance', text: 'All-risk cover arranged for the full door-to-door journey.' },
        { title: 'Consolidation', text: 'Combine smaller consignments into one shipment to reduce cost.' },
        { title: 'Project cargo', text: 'Out-of-gauge, heavy-lift and multi-leg movements planned in detail.' },
      ]}
    />
  );
}

export function AirFreightPage() {
  return (
    <ServiceDetail
      eyebrow="Time-critical air cargo"
      title="Air Freight"
      subtitle="Fast scheduled and priority air cargo for time-critical consignments, worldwide."
      image="https://images.pexels.com/photos/33824584/pexels-photo-33824584.jpeg?auto=compress&cs=tinysrgb&w=1920"
      ctaImage={SHIP_IMG}
      icon={Ship}
      intro={[
        'When days matter, air freight is the answer. We book space on scheduled airline services and dedicated cargo flights, moving urgent consignments from the United Kingdom to airports worldwide.',
        'Our team handles everything air cargo demands: security screening requirements, dangerous goods declarations, airway bills and priority handling at both departure and arrival airports.',
        'From small urgent shipments to full charter, we match the service level to your deadline — with door-to-airport or door-to-door options.',
      ]}
      features={[
        { title: 'Express & standard air', text: 'Next-flight-out, priority and economy air freight services.' },
        { title: 'Airport-to-airport', text: 'The fastest, most economical option when you arrange destination delivery.' },
        { title: 'Door-to-door', text: 'Collection, air transit and final delivery handled entirely by our team.' },
        { title: 'Dangerous goods', text: 'Fully documented DG shipments prepared to IATA requirements.' },
        { title: 'Airway bills', text: 'Complete air document preparation, including AWB issuance.' },
        { title: 'Charter services', text: 'Part and full aircraft charter for urgent or oversized cargo.' },
      ]}
    />
  );
}
