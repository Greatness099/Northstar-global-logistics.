import { useState } from 'react';
import { CircleCheck, Loader2, AlertCircle, Send } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import ContactInfo from '@/components/ContactInfo';
import { submitContactMessage, ValidationError } from '@/lib/publicApi';

const INITIAL = { full_name: '', email: '', phone: '', subject: '', message: '' };

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof typeof INITIAL, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const set = (key: keyof typeof INITIAL) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((errs) => ({ ...errs, [key]: undefined }));
  };

  function validate(): boolean {
    const errs: Partial<Record<keyof typeof INITIAL, string>> = {};
    if (!form.full_name.trim()) errs.full_name = 'This field is required.';
    if (!form.email.trim()) errs.email = 'This field is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errs.email = 'Please enter a valid email address.';
    if (!form.subject.trim()) errs.subject = 'This field is required.';
    if (!form.message.trim()) errs.message = 'This field is required.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    if (!validate()) return;
    setSubmitting(true);
    try {
      await submitContactMessage(form);
      setSent(true);
      setForm(INITIAL);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setFormError(err instanceof ValidationError ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <PageHeader
        title="Contact Us"
        subtitle="Questions about a shipment, a quotation or anything else? Our team is here to help."
        image="https://images.pexels.com/photos/7433869/pexels-photo-7433869.jpeg?auto=compress&cs=tinysrgb&w=1920"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
      />

      <section className="bg-mist-100 py-14 sm:py-20">
        <div className="container-app">
          <ContactInfo />

          <div className="mt-14 grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <p className="eyebrow">Customer enquiries</p>
              <h2 className="mt-3 text-2xl font-bold text-navy-800">Send us a message</h2>
              <p className="mt-4 text-sm leading-relaxed text-navy-600">
                Whether you are moving personal belongings across the world or shipping commercial cargo
                every week, our team will help you choose the right service and prepare the correct
                documentation. We aim to respond to every enquiry within one business day.
              </p>
              <div className="mt-8 rounded-2xl bg-navy-800 p-6">
                <h3 className="text-sm font-semibold text-gold-400">Northstar Global Logistics</h3>
                <p className="mt-2 text-sm italic text-white/70">
                  Connecting the World. Delivering with Confidence.
                </p>
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  United Kingdom headquarters — serving customers worldwide.
                  <br />
                  All enquiries are handled by our customer service team during UK business hours.
                </p>
              </div>
            </div>

            <div className="lg:col-span-3">
              {sent ? (
                <div className="card p-8 text-center sm:p-12">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
                    <CircleCheck className="h-9 w-9 text-emerald-600" />
                  </span>
                  <h2 className="mt-6 font-display text-2xl font-bold text-navy-800">
                    Message sent
                  </h2>
                  <p className="mt-3 text-sm text-navy-600">
                    Thank you for contacting Northstar Global Logistics. Our customer service team will
                    reply to your enquiry as soon as possible.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="btn-outline-navy mt-8"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="card space-y-5 p-6 sm:p-8" noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="input-label">Full name <span className="text-red-500">*</span></label>
                      <input className="input" value={form.full_name} onChange={set('full_name')} autoComplete="name" />
                      {errors.full_name && <p className="field-error">{errors.full_name}</p>}
                    </div>
                    <div>
                      <label className="input-label">Email address <span className="text-red-500">*</span></label>
                      <input type="email" className="input" value={form.email} onChange={set('email')} autoComplete="email" />
                      {errors.email && <p className="field-error">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="input-label">Telephone number</label>
                      <input type="tel" className="input" value={form.phone} onChange={set('phone')} autoComplete="tel" />
                    </div>
                    <div>
                      <label className="input-label">Subject <span className="text-red-500">*</span></label>
                      <input className="input" value={form.subject} onChange={set('subject')} />
                      {errors.subject && <p className="field-error">{errors.subject}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <label className="input-label">Your message <span className="text-red-500">*</span></label>
                      <textarea className="input min-h-[140px]" value={form.message} onChange={set('message')} />
                      {errors.message && <p className="field-error">{errors.message}</p>}
                    </div>
                  </div>

                  {formError && (
                    <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-4" role="alert">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                      <p className="text-sm text-red-700">{formError}</p>
                    </div>
                  )}

                  <div className="flex justify-end">
                    <button type="submit" disabled={submitting} className="btn-gold px-10">
                      {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                      {submitting ? 'Sending…' : 'Send Message'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
