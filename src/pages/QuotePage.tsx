import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CircleCheck, Loader2, AlertCircle, Calculator } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { submitQuotationRequest, ValidationError } from '@/lib/publicApi';
import { SHIPPING_METHODS } from '@/lib/types';

const CARGO_TYPES = [
  'International parcels', 'Air freight', 'Sea freight', 'Road transportation',
  'Commercial cargo', 'Personal belongings', 'Business shipment',
];

const INITIAL = {
  full_name: '', email: '', phone: '', origin_country: '', destination_country: '',
  cargo_description: '', cargo_type: '', weight_kg: '', dimensions: '',
  preferred_shipping_method: 'Air Freight', additional_information: '',
};

type FormState = typeof INITIAL;

export default function QuotePage() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const set = (key: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((errs) => ({ ...errs, [key]: undefined }));
  };

  function validate(): boolean {
    const errs: Partial<Record<keyof FormState, string>> = {};
    const req: (keyof FormState)[] = [
      'full_name', 'email', 'phone', 'origin_country', 'destination_country',
      'cargo_description', 'weight_kg',
    ];
    for (const k of req) if (!form[k].trim()) errs[k] = 'This field is required.';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (form.weight_kg && !(Number(form.weight_kg) > 0)) errs.weight_kg = 'Please enter a valid weight.';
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
      const result = await submitQuotationRequest(form);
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
          title="Quotation Request Received"
          breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Get a Quote' }]}
        />
        <section className="py-16 sm:py-20">
          <div className="container-app max-w-2xl">
            <div className="card p-8 text-center sm:p-12">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
                <CircleCheck className="h-9 w-9 text-emerald-600" />
              </span>
              <h2 className="mt-6 font-display text-2xl font-bold text-navy-800">
                Thank you — your quotation request has been received.
              </h2>
              <p className="mt-3 text-sm text-navy-600">Your reference number is</p>
              <p className="mt-2 inline-block rounded-lg bg-mist-100 px-5 py-2.5 font-mono text-lg font-bold tracking-wide text-navy-800">
                {reference}
              </p>
              <p className="mt-6 text-sm text-navy-600">
                Our freight team will review your cargo details and respond with a tailored quotation by
                email. Quotations are prepared individually — we do not publish fixed prices online.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link to="/" className="btn-navy">Back to Home</Link>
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
        title="Get a Shipping Quote"
        subtitle="Tell us about your cargo and route, and our freight team will prepare a tailored quotation."
        image="https://images.pexels.com/photos/17311127/pexels-photo-17311127.jpeg?auto=compress&cs=tinysrgb&w=1920"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Get a Quote' }]}
      />

      <section className="bg-mist-100 py-14 sm:py-20">
        <div className="container-app max-w-3xl">
          <form onSubmit={handleSubmit} className="card space-y-6 p-6 sm:p-10" noValidate>
            <div className="flex items-center gap-3 border-b border-mist-200 pb-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-800">
                <Calculator className="h-5 w-5 text-gold-400" />
              </span>
              <div>
                <h2 className="text-lg font-bold text-navy-800">Quotation Request</h2>
                <p className="text-xs text-navy-500">All fields marked * are required</p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {([
                ['full_name', 'Full name', 'text', true],
                ['email', 'Email address', 'email', true],
                ['phone', 'Telephone number', 'tel', true],
              ] as const).map(([key, label, type, required]) => (
                <div key={key}>
                  <label className="input-label">
                    {label} {required && <span className="text-red-500">*</span>}
                  </label>
                  <input type={type} className="input" value={form[key]} onChange={set(key)} />
                  {errors[key] && <p className="field-error">{errors[key]}</p>}
                </div>
              ))}
              <div>
                <label className="input-label">Origin country <span className="text-red-500">*</span></label>
                <input className="input" value={form.origin_country} onChange={set('origin_country')} />
                {errors.origin_country && <p className="field-error">{errors.origin_country}</p>}
              </div>
              <div>
                <label className="input-label">Destination country <span className="text-red-500">*</span></label>
                <input className="input" value={form.destination_country} onChange={set('destination_country')} />
                {errors.destination_country && <p className="field-error">{errors.destination_country}</p>}
              </div>
              <div>
                <label className="input-label">Cargo type</label>
                <select className="input" value={form.cargo_type} onChange={set('cargo_type')}>
                  <option value="">Select a cargo type…</option>
                  {CARGO_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="input-label">Preferred shipping method <span className="text-red-500">*</span></label>
                <select className="input" value={form.preferred_shipping_method} onChange={set('preferred_shipping_method')}>
                  {SHIPPING_METHODS.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="input-label">Weight (kg) <span className="text-red-500">*</span></label>
                <input type="number" min="0" step="0.01" className="input" value={form.weight_kg} onChange={set('weight_kg')} />
                {errors.weight_kg && <p className="field-error">{errors.weight_kg}</p>}
              </div>
              <div>
                <label className="input-label">Dimensions</label>
                <input className="input" value={form.dimensions} onChange={set('dimensions')} placeholder="e.g. 120 x 80 x 100 cm" />
              </div>
              <div className="sm:col-span-2">
                <label className="input-label">Cargo description <span className="text-red-500">*</span></label>
                <textarea className="input min-h-[90px]" value={form.cargo_description} onChange={set('cargo_description')} placeholder="Describe the goods you need to ship" />
                {errors.cargo_description && <p className="field-error">{errors.cargo_description}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="input-label">Additional information</label>
                <textarea className="input min-h-[80px]" value={form.additional_information} onChange={set('additional_information')} placeholder="Timelines, insurance, special handling requirements…" />
              </div>
            </div>

            {formError && (
              <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-4" role="alert">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                <p className="text-sm text-red-700">{formError}</p>
              </div>
            )}

            <div className="flex justify-end border-t border-mist-200 pt-6">
              <button type="submit" disabled={submitting} className="btn-gold px-10">
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Calculator className="h-4 w-4" />}
                {submitting ? 'Submitting…' : 'Request Quotation'}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
