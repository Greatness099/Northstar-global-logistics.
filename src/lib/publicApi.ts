import { supabase } from './supabase';
import type {
  ContactMessage,
  DeliveryRequest,
  PublicTrackingResult,
  QuotationRequest,
  SiteSetting,
} from './types';

const TRIM = (s: string) => s.trim();
const isNonEmpty = (s: string) => TRIM(s).length > 0;

export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export class ValidationError extends Error {}

export function requireFields(values: Record<string, unknown>, fields: string[]): void {
  for (const f of fields) {
    const v = values[f];
    if (typeof v !== 'string' || !isNonEmpty(v)) {
      throw new ValidationError(`Please complete all required fields (missing: ${f.replace(/_/g, ' ')}).`);
    }
  }
}

export function requireEmail(value: string): string {
  const v = TRIM(value);
  if (!emailRegex.test(v)) throw new ValidationError('Please enter a valid email address.');
  return v;
}

export function requirePositiveNumber(value: string | number, label: string): number {
  const n = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(n) || n <= 0) {
    throw new ValidationError(`Please enter a valid positive number for ${label}.`);
  }
  return n;
}

export function requireInt(value: string | number, label: string): number {
  const n = typeof value === 'number' ? value : Number(value);
  if (!Number.isInteger(n) || n <= 0) {
    throw new ValidationError(`Please enter a valid whole number for ${label}.`);
  }
  return n;
}

export interface PublicSubmissionResult {
  reference: string;
}

export async function submitDeliveryRequest(payload: {
  customer_full_name: string;
  customer_email: string;
  customer_phone: string;
  customer_company?: string;
  sender_full_name: string;
  sender_address: string;
  sender_country: string;
  sender_city: string;
  sender_postal_code: string;
  sender_phone: string;
  recipient_full_name: string;
  recipient_address: string;
  recipient_country: string;
  recipient_city: string;
  recipient_postal_code: string;
  recipient_phone: string;
  package_description: string;
  package_weight_kg: string | number;
  package_dimensions?: string;
  package_count: string | number;
  shipping_method: string;
  additional_instructions?: string;
}): Promise<PublicSubmissionResult> {
  requireFields(payload, [
    'customer_full_name', 'sender_full_name', 'sender_address', 'sender_country', 'sender_city',
    'sender_postal_code', 'sender_phone', 'recipient_full_name', 'recipient_address',
    'recipient_country', 'recipient_city', 'recipient_postal_code', 'recipient_phone',
    'package_description', 'shipping_method',
  ]);
  const email = requireEmail(payload.customer_email);
  const phone = TRIM(payload.customer_phone);
  if (phone.length < 6) throw new ValidationError('Please enter a valid telephone number.');

  const { data, error } = await supabase
    .from('delivery_requests')
    .insert({
      customer_full_name: TRIM(payload.customer_full_name),
      customer_email: email,
      customer_phone: phone,
      customer_company: TRIM(payload.customer_company ?? '') || null,
      sender_full_name: TRIM(payload.sender_full_name),
      sender_address: TRIM(payload.sender_address),
      sender_country: TRIM(payload.sender_country),
      sender_city: TRIM(payload.sender_city),
      sender_postal_code: TRIM(payload.sender_postal_code),
      sender_phone: TRIM(payload.sender_phone),
      recipient_full_name: TRIM(payload.recipient_full_name),
      recipient_address: TRIM(payload.recipient_address),
      recipient_country: TRIM(payload.recipient_country),
      recipient_city: TRIM(payload.recipient_city),
      recipient_postal_code: TRIM(payload.recipient_postal_code),
      recipient_phone: TRIM(payload.recipient_phone),
      package_description: TRIM(payload.package_description),
      package_weight_kg: requirePositiveNumber(payload.package_weight_kg, 'package weight'),
      package_dimensions: TRIM(payload.package_dimensions ?? '') || null,
      package_count: requireInt(payload.package_count, 'number of packages'),
      shipping_method: payload.shipping_method,
      additional_instructions: TRIM(payload.additional_instructions ?? '') || null,
    })
    .select('booking_reference')
    .maybeSingle();

  if (error) throw new Error('We could not save your request. Please try again shortly.');
  if (!data) throw new Error('Your request could not be completed. Please try again.');
  return { reference: data.booking_reference };
}

export async function submitQuotationRequest(payload: {
  full_name: string;
  email: string;
  phone: string;
  origin_country: string;
  destination_country: string;
  cargo_description: string;
  cargo_type?: string;
  weight_kg: string | number;
  dimensions?: string;
  preferred_shipping_method: string;
  additional_information?: string;
}): Promise<PublicSubmissionResult> {
  requireFields(payload, [
    'full_name', 'origin_country', 'destination_country', 'cargo_description', 'preferred_shipping_method',
  ]);
  const email = requireEmail(payload.email);
  const phone = TRIM(payload.phone);
  if (phone.length < 6) throw new ValidationError('Please enter a valid telephone number.');

  const { data, error } = await supabase
    .from('quotation_requests')
    .insert({
      full_name: TRIM(payload.full_name),
      email,
      phone,
      origin_country: TRIM(payload.origin_country),
      destination_country: TRIM(payload.destination_country),
      cargo_description: TRIM(payload.cargo_description),
      cargo_type: TRIM(payload.cargo_type ?? '') || null,
      weight_kg: requirePositiveNumber(payload.weight_kg, 'weight'),
      dimensions: TRIM(payload.dimensions ?? '') || null,
      preferred_shipping_method: payload.preferred_shipping_method,
      additional_information: TRIM(payload.additional_information ?? '') || null,
    })
    .select('reference')
    .maybeSingle();

  if (error) throw new Error('We could not save your quotation request. Please try again shortly.');
  if (!data) throw new Error('Your request could not be completed. Please try again.');
  return { reference: data.reference };
}

export async function submitContactMessage(payload: {
  full_name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}): Promise<void> {
  requireFields(payload, ['full_name', 'subject', 'message']);
  const email = requireEmail(payload.email);

  const { error } = await supabase.from('contact_messages').insert({
    full_name: TRIM(payload.full_name),
    email,
    phone: TRIM(payload.phone ?? '') || null,
    subject: TRIM(payload.subject),
    message: TRIM(payload.message),
  });

  if (error) throw new Error('We could not send your message. Please try again shortly.');
}

export function normaliseTrackingNumber(input: string): string {
  return TRIM(input).toUpperCase();
}

export async function trackShipment(trackingNumber: string): Promise<PublicTrackingResult | null> {
  const { data, error } = await supabase.rpc('public_track_shipment', {
    p_tracking_number: normaliseTrackingNumber(trackingNumber),
  });
  if (error) throw new Error('Tracking is temporarily unavailable. Please try again shortly.');
  if (!data || data.length === 0) return null;
  return data[0] as PublicTrackingResult;
}

export async function getSiteSettings(): Promise<SiteSetting[]> {
  const { data, error } = await supabase
    .from('site_settings')
    .select('setting_key, setting_value, updated_at');
  if (error) return [];
  return data ?? [];
}
