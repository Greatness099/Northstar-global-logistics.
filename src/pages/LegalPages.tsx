import PageHeader from '@/components/PageHeader';

interface LegalSection {
  heading: string;
  body: string[];
}

function LegalPage({
  title, updated, sections,
}: { title: string; updated: string; sections: LegalSection[] }) {
  return (
    <div>
      <PageHeader title={title} breadcrumbs={[{ label: 'Home', to: '/' }, { label: title }]} />
      <section className="py-14 sm:py-20">
        <div className="container-app max-w-3xl space-y-10">
          <p className="text-xs uppercase tracking-wider text-navy-400">Last updated: {updated}</p>
          {sections.map((s) => (
            <div key={s.heading}>
              <h2 className="text-xl font-bold text-navy-800">{s.heading}</h2>
              <div className="mt-3 space-y-3">
                {s.body.map((p, i) => (
                  <p key={i} className="text-sm leading-relaxed text-navy-600">{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="18 December 2026"
      sections={[
        {
          heading: '1. Who we are',
          body: [
            'Northstar Global Logistics ("we", "us") is an international logistics and freight forwarding company headquartered in the United Kingdom. This policy explains how we handle personal data collected through this website.',
          ],
        },
        {
          heading: '2. Information we collect',
          body: [
            'We collect information you provide when you request a delivery, ask for a quotation, send us a message or use our shipment tracking: your name, email address, telephone number, company name, collection and delivery addresses, and details of the items you are shipping.',
            'We also collect technical information such as your IP address and browser type when you visit the website.',
          ],
        },
        {
          heading: '3. How we use your information',
          body: [
            'We use your information to arrange collections and deliveries, prepare quotations, communicate with you about your shipments and enquiries, maintain accurate shipment records, and comply with customs and legal obligations.',
          ],
        },
        {
          heading: '4. Sharing your information',
          body: [
            'We share shipment information with carriers, customs authorities and delivery partners as required to move your goods. We do not sell your personal data to third parties.',
            'Our website stores data with Supabase, which acts as our data processor under a data processing agreement.',
          ],
        },
        {
          heading: '5. Data retention',
          body: [
            'We keep shipment and customer records for as long as required for legal, customs and accounting purposes. Enquiries that do not lead to a booking are retained for up to 24 months.',
          ],
        },
        {
          heading: '6. Your rights',
          body: [
            'You may request access to, correction of, or deletion of your personal data by contacting us using the details on our Contact page. You may also lodge a complaint with the UK Information Commissioner’s Office.',
          ],
        },
      ]}
    />
  );
}

export function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      updated="18 December 2026"
      sections={[
        {
          heading: '1. About these terms',
          body: [
            'These terms govern your use of the Northstar Global Logistics website and the services offered through it, including delivery requests, quotation requests and shipment tracking. By using the website you accept these terms.',
          ],
        },
        {
          heading: '2. Quotations',
          body: [
            'All quotations are prepared individually based on the cargo information you provide and are subject to review by our operations team. A quotation is an indicative offer until confirmed in writing and does not constitute a contract of carriage.',
          ],
        },
        {
          heading: '3. Delivery requests',
          body: [
            'Submitting a delivery request is a request for service, not a confirmed booking. A booking exists only after we confirm collection arrangements with you. We reserve the right to decline any request.',
          ],
        },
        {
          heading: '4. Tracking information',
          body: [
            'Tracking updates are recorded by our operations team as shipments progress. While we aim for accuracy, tracking information is provided for guidance and may be affected by customs, weather and carrier schedules.',
          ],
        },
        {
          heading: '5. Prohibited goods',
          body: [
            'You must not ship illegal, dangerous, perishable or restricted items through our services. We may refuse or return consignments containing prohibited goods, and costs incurred will be charged to the sender.',
          ],
        },
        {
          heading: '6. Liability',
          body: [
            'Our liability for loss of or damage to goods is limited in accordance with the applicable international conventions and the terms of the contract of carriage issued for your shipment. Nothing in these terms limits liability that cannot be limited by law.',
          ],
        },
        {
          heading: '7. Governing law',
          body: [
            'These terms are governed by the laws of England and Wales, and the courts of England and Wales have exclusive jurisdiction.',
          ],
        },
      ]}
    />
  );
}

export function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      updated="18 December 2026"
      sections={[
        {
          heading: '1. What are cookies',
          body: [
            'Cookies are small text files stored on your device when you visit a website. They help websites function correctly and remember your preferences.',
          ],
        },
        {
          heading: '2. Cookies we use',
          body: [
            'This website uses only essential cookies required for the site to operate, including cookies that keep administrators signed in securely while they manage shipments. We do not use advertising or third-party analytics cookies.',
          ],
        },
        {
          heading: '3. Managing cookies',
          body: [
            'You can clear or block cookies through your browser settings. Blocking essential cookies may prevent parts of the website, including shipment tracking and the administrator dashboard, from working correctly.',
          ],
        },
      ]}
    />
  );
}
