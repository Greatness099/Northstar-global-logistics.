import ServiceDetail, { AIR_IMG } from './ServiceDetail';
import { Globe2 } from 'lucide-react';

export default function InternationalShippingPage() {
  return (
    <ServiceDetail
      eyebrow="Worldwide delivery"
      title="International Shipping"
      subtitle="Door-to-door parcel and cargo shipping from the United Kingdom to more than 200 countries and territories."
      image="https://images.pexels.com/photos/2231744/pexels-photo-2231744.jpeg?auto=compress&cs=tinysrgb&w=1920"
      ctaImage={AIR_IMG}
      icon={Globe2}
      intro={[
        'Sending a parcel abroad should feel as simple as sending one across town. Our international shipping service handles the routing, documentation and customs paperwork for you — whether you are posting a gift to family or dispatching stock to overseas customers.',
        'Every international consignment is registered with its own tracking number, so you and your recipient can follow it from collection in the United Kingdom to final delivery, wherever that may be.',
        'We ship to Europe, the Americas, Africa, Asia and Oceania through our trusted partner network of airlines, shipping lines and hauliers.',
      ]}
      features={[
        { title: 'Door-to-door delivery', text: 'Collection from any UK address and delivery to the recipient’s door in the destination country.' },
        { title: 'Customs documentation', text: 'We prepare commercial invoices, customs declarations and certificates of origin where required.' },
        { title: 'Full tracking', text: 'A unique tracking number for every consignment, with milestone updates recorded by our operations team.' },
        { title: 'Flexible services', text: 'Express, standard and economy options to balance speed and cost for every destination.' },
        { title: 'Packaging guidance', text: 'Advice on export packing standards to keep goods protected over long distances.' },
        { title: 'Destination support', text: 'Assistance with destination-country import rules, duties and restricted goods.' },
      ]}
    />
  );
}
