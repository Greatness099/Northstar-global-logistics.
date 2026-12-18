export function formatDate(value: string | null | undefined): string {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function formatDateTime(value: string | null | undefined): string {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatWeight(kg: number | null | undefined): string {
  if (kg === null || kg === undefined) return '—';
  return `${Number(kg).toLocaleString('en-GB', { maximumFractionDigits: 2 })} kg`;
}

export function statusTone(status: string): string {
  switch (status) {
    case 'Successfully Delivered':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'Delivery Exception':
    case 'On Hold':
      return 'bg-amber-50 text-amber-700 border-amber-200';
    case 'Shipment Registered':
    case 'Processing':
      return 'bg-mist-100 text-navy-600 border-mist-300';
    default:
      return 'bg-navy-50 text-navy-700 border-navy-200';
  }
}

export function isProgressed(status: string): boolean {
  return status !== 'Delivery Exception' && status !== 'On Hold';
}
