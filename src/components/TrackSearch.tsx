import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PackageSearch, Loader2, AlertCircle } from 'lucide-react';
import { trackShipment, normaliseTrackingNumber } from '@/lib/publicApi';

interface Props {
  variant?: 'light' | 'dark';
}

export default function TrackSearch({ variant = 'dark' }: Props) {
  const [value, setValue] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const dark = variant === 'dark';

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = normaliseTrackingNumber(value);
    if (!/^NSGL-\d{4}-\d{8}$/.test(cleaned)) {
      setError('Please enter a valid tracking number, for example NSGL-2026-83927451.');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const result = await trackShipment(cleaned);
      if (!result) {
        setError('No shipment was found with that tracking number. Please check it and try again.');
        setLoading(false);
        return;
      }
      navigate(`/track/${encodeURIComponent(cleaned)}`);
    } catch {
      setError('Tracking is temporarily unavailable. Please try again shortly.');
      setLoading(false);
    }
  }

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit}
        className={`flex flex-col gap-3 sm:flex-row ${dark ? '' : ''}`}
        noValidate
      >
        <label htmlFor={`tracking-${variant}`} className="sr-only">
          Tracking number
        </label>
        <div className="relative flex-1">
          <PackageSearch
            className={`pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 ${
              dark ? 'text-navy-300' : 'text-navy-400'
            }`}
          />
          <input
            id={`tracking-${variant}`}
            type="text"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setError(null);
            }}
            placeholder="Enter tracking number, e.g. NSGL-2026-83927451"
            autoComplete="off"
            className={`w-full rounded-lg py-3.5 pl-12 pr-4 text-sm outline-none transition-colors ${
              dark
                ? 'border border-white/20 bg-white/10 text-white placeholder-white/50 focus:border-gold-500 focus:bg-white/15'
                : 'border border-mist-300 bg-white text-navy-800 placeholder-navy-300 focus:border-navy-500'
            }`}
          />
        </div>
        <button type="submit" disabled={loading} className="btn-gold sm:w-auto">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <PackageSearch className="h-4 w-4" />}
          {loading ? 'Searching…' : 'Track Shipment'}
        </button>
      </form>
      {error && (
        <p
          className={`mt-3 flex items-start gap-2 text-sm ${dark ? 'text-amber-300' : 'text-red-600'}`}
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
