import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CircleCheck, Loader2, AlertCircle, Send } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { submitDeliveryRequest, ValidationError } from '@/lib/publicApi';
import { SHIPPING_METHODS } from '@/lib/types';

const INITIAL = {
  customer_full_name: '', customer_email: '', customer_phone: '', customer_company: '',
  sender_full_name: '', sender_address: '', sender_country: '', sender_city: '',
  sender_postal_code: '', sender_phone: '',
  recipient_full_name: '', recipient_address: '', recipient_country: '', recipient_city: '',
  recipient_postal_code: '', recipient_phone: '',
  package_description: '', package_weight_kg: '', package_dimensions: '', package_count: '1',
  shipping_method: 'Air Freight', additional_instructions: '',
};

type FormState = typeof INITIAL;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="card p-6 sm:p-8">
      <legend className="sr-only">{title}</legend>
      <h2 className="text-lg font-bold text-navy-800">{title}</h2>
      <div className="mt-6">{children}</div>
    </fieldset>
  );
}

function Field({
  label, required, error, children,
}: { label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="input-label">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}

export default function DeliveryRequestPage() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((errs) => ({ ...errs, [key]: undefined }));
  };

  function validate(): boolean {
    const errs: Partial<Record<keyof FormState, string>> = {};
    const req: (keyof FormState)[] = [
      'customer_full_name', 'customer_email', 'customer_phone',
      'sender_full_name', 'sender_address', 'sender_country', 'sender_city', 'sender_postal_code', 'sender_phone',
      'recipient_full_name', 'recipient_address', 'recipient_country', 'recipient_city', 'recipient_postal_code', 'recipient_phone',
      'package_description', 'package_weight_kg',
    ];
    for (const k of req) if (!form[k].trim()) errs[k] = 'This field is required.';
    if (form.customer_email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.customer_email.trim())) {
      errs.customer_email = 'Please enter a valid email address.';
    }
    if (form.package_weight_kg && !(Number(form.package_weight_kg) > 0)) {
      errs.package_weight_kg = 'Please enter a valid weight.';
    }
    if (form.package_count && !(Number(form.package_count) >= 1)) {
      errs.package_count = 'Please enter at least 1.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    if (!validate()) {
      setFormError('Please review the highlighted fields and try again.');
      return;
    }
    setSubmitting(true);
    try {
      const result = await submitDeliveryRequest(form);
      setReference(result.reference);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setFormError(err instanceof ValidationError ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (reference) {
    return (
      <div>
        <PageHeader
          title="Delivery Request Received"
          breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Request Delivery' }]}
        />
        <section className="py-16 sm:py-20">
          <div className="container-app max-w-2xl">
            <div className="card p-8 text-center sm:p-12">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
                <CircleCheck className="h-9 w-9 text-emerald-600" />
              </span>
              <h2 className="mt-6 font-display text-2xl font-bold text-navy-800">
                Thank you — your request has been submitted.
              </h2>
              <p className="mt-3 text-sm text-navy-600">
                Your booking reference is
              </p>
              <p className="mt-2 inline-block rounded-lg bg-mist-100 px-5 py-2.5 font-mono text-lg font-bold tracking-wide text-navy-800">
                {reference}
              </p>
              <p className="mt-6 text-sm text-navy-600">
                Please keep this reference safe. Our operations team will review your request and contact
                you to confirm collection arrangements.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link to="/" className="btn-navy">Back to Home</Link>
                <Link to="/quote" className="btn-outline-navy">Get a Quote</Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Request a Delivery"
        subtitle="Tell us what you need to send and we will arrange collection and delivery — anywhere in the world."
        image="https://images.pexels.com/photos/6407553/pexels-photo-6407553.jpeg?auto=compress&cs=tinysrgb&w=1920"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Request Delivery' }]}
      />

      <section className="bg-mist-100 py-14 sm:py-20">
        <div className="container-app max-w-3xl">
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <Section title="Customer Information">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" required error={errors.customer_full_name}>
                  <input className="input" value={form.customer_full_name} onChange={set('customer_full_name')} autoComplete="name" />
                </Field>
                <Field label="Email address" required error={errors.customer_email}>
                  <input type="email" className="input" value={form.customer_email} onChange={set('customer_email')} autoComplete="email" />
                </Field>
                <Field label="Telephone number" required error={errors.customer_phone}>
                  <input type="tel" className="input" value={form.customer_phone} onChange={set('customer_phone')} autoComplete="tel" />
                </Field>
                <Field label="Company name (optional)">
                  <input className="input" value={form.customer_company} onChange={set('customer_company')} autoComplete="organization" />
                </Field>
              </div>
            </Section>

            <Section title="Sender Information — Collection">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Sender's full name" required error={errors.sender_full_name}>
                  <input className="input" value={form.sender_full_name} onChange={set('sender_full_name')} />
                </Field>
                <Field label="Collection address" required error={errors.sender_address}>
                  <input className="input" value={form.sender_address} onChange={set('sender_address')} autoComplete="street-address" />
                </Field>
                <Field label="Country" required error={errors.sender_country}>
                  <input className="input" value={form.sender_country} onChange={set('sender_country')} autoComplete="country-name" />
                </Field>
                <Field label="City" required error={errors.sender_city}>
                  <input className="input" value={form.sender_city} onChange={set('sender_city')} />
                </Field>
                <Field label="Postal code" required error={errors.sender_postal_code}>
                  <input className="input" value={form.sender_postal_code} onChange={set('sender_postal_code')} autoComplete="postal-code" />
                </Field>
                <Field label="Telephone number" required error={errors.sender_phone}>
                  <input type="tel" className="input" value={form.sender_phone} onChange={set('sender_phone')} />
                </Field>
              </div>
            </Section>

            <Section title="Recipient Information — Destination">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Recipient's full name" required error={errors.recipient_full_name}>
                  <input className="input" value={form.recipient_full_name} onChange={set('recipient_full_name')} />
                </Field>
                <Field label="Destination address" required error={errors.recipient_address}>
                  <input className="input" value={form.recipient_address} onChange={set('recipient_address')} />
                </Field>
                <Field label="Country" required error={errors.recipient_country}>
                  <input className="input" value={form.recipient_country} onChange={set('recipient_country')} />
                </Field>
                <Field label="City" required error={errors.recipient_city}>
                  <input className="input" value={form.recipient_city} onChange={set('recipient_city')} />
                </Field>
                <Field label="Postal code" required error={errors.recipient_postal_code}>
                  <input className="input" value={form.recipient_postal_code} onChange={set('recipient_postal_code')} />
                </Field>
                <Field label="Telephone number" required error={errors.recipient_phone}>
                  <input type="tel" className="input" value={form.recipient_phone} onChange={set('recipient_phone')} />
                </Field>
              </div>
            </Section>

            <Section title="Package Information">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field label="Package description" required error={errors.package_description}>
                    <textarea className="input min-h-[90px]" value={form.package_description} onChange={set('package_description')} placeholder="e.g. Cardboard boxes of books and clothing" />
                  </Field>
                </div>
                <Field label="Package weight (kg)" required error={errors.package_weight_kg}>
                  <input type="number" min="0" step="0.01" className="input" value={form.package_weight_kg} onChange={set('package_weight_kg')} />
                </Field>
                <Field label="Package dimensions" error={errors.package_dimensions}>
                  <input className="input" value={form.package_dimensions} onChange={set('package_dimensions')} placeholder="e.g. 60 x 40 x 40 cm" />
                </Field>
                <Field label="Number of packages" error={errors.package_count}>
                  <input type="number" min="1" step="1" className="input" value={form.package_count} onChange={set('package_count')} />
                </Field>
                <Field label="Shipping method" required>
                  <select className="input" value={form.shipping_method} onChange={set('shipping_method')}>
                    {SHIPPING_METHODS.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Additional instructions">
                    <textarea className="input min-h-[80px]" value={form.additional_instructions} onChange={set('additional_instructions')} placeholder="Anything our team should know about collection or delivery" />
                  </Field>
                </div>
              </div>
            </Section>

            {formError && (
              <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-4" role="alert">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                <p className="text-sm text-red-700">{formError}</p>
              </div>
            )}

            <div className="flex justify-end">
              <button type="submit" disabled={submitting} className="btn-gold px-10">
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                {submitting ? 'Submitting…' : 'Submit Delivery Request'}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
