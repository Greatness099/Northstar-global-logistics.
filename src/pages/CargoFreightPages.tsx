import ServiceDetail, { SEA_IMG, ROAD_IMG } from './ServiceDetail';
import { Ship, Truck } from 'lucide-react';

export function SeaFreightPage() {
  return (
    <ServiceDetail
      eyebrow="Ocean cargo"
      title="Sea Freight"
      subtitle="Cost-effective full and part container loads for commercial goods, vehicles and personal effects."
      image="https://images.pexels.com/photos/16229885/pexels-photo-16229885.jpeg?auto=compress&cs=tinysrgb&w=1920"
      ctaImage={SEA_IMG}
      icon={Ship}
      intro={[
        'For heavy, bulky or high-volume cargo, sea freight remains the most economical way to move goods across the world. We manage the entire ocean leg — from booking the vessel space to delivering the container at destination.',
        'We offer full container loads (FCL) for large consignments and part container loads (LCL) for smaller shipments that share container space, paying only for the volume you use.',
        'Our team handles export packing, bills of lading, marine insurance arrangements and destination port clearance, so your cargo moves without surprises.',
      ]}
      features={[
        { title: 'FCL & LCL options', text: 'Dedicated 20ft/40ft containers or shared container space charged by volume.' },
        { title: 'Port-to-port or door-to-door', text: 'Choose the service level that suits your budget and timeline.' },
        { title: 'Vehicles & personal effects', text: 'Specialist handling for car exports, household moves and relocation shipments.' },
        { title: 'Bills of lading', text: 'Complete shipping document preparation and original bill issuance.' },
        { title: 'Marine insurance', text: 'Arrangement of cargo insurance cover for the ocean transit.' },
        { title: 'Destination clearance', text: 'Customs clearance and delivery from destination port to final address.' },
      ]}
    />
  );
}

export function RoadFreightPage() {
  return (
    <ServiceDetail
      eyebrow="Road haulage"
      title="Road Freight & Cargo Transport"
      subtitle="UK and European road haulage, groupage and full loads — with cross-border distribution beyond."
      image="https://images.pexels.com/photos/6169129/pexels-photo-6169129.jpeg?auto=compress&cs=tinysrgb&w=1920"
      ctaImage={ROAD_IMG}
      icon={Truck}
      intro={[
        'Road freight is the backbone of every supply chain. We operate daily UK collections, European groupage services and full-load movements, connecting into our air and sea services for worldwide destinations.',
        'Whether you need a single pallet moved across the country or scheduled distribution across Europe, we match the right vehicle to the load — from vans to articulated trailers.',
        'For shipments leaving Europe, our road services link seamlessly with air and sea freight, keeping one team responsible for the whole journey.',
      ]}
      features={[
        { title: 'UK distribution', text: 'Same-day, next-day and economy road services throughout the United Kingdom.' },
        { title: 'European groupage', text: 'Cost-effective shared-load transport across Europe on scheduled departures.' },
        { title: 'Full loads (FTL)', text: 'Dedicated vehicles for time-critical or high-value full-load movements.' },
        { title: 'Pallet & parcel handling', text: 'From single parcels to full trailer loads of palletised freight.' },
        { title: 'Cross-border expertise', text: 'Customs and transit documentation for destinations beyond the EU.' },
        { title: 'Warehousing & consolidation', text: 'Secure storage, pick-and-pack and consolidation before onward shipping.' },
      ]}
    />
  );
}
