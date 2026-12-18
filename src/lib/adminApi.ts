import { supabase } from './supabase';
import type {
  ContactMessage,
  ContactMessageStatus,
  Customer,
  DeliveryRequest,
  DeliveryRequestStatus,
  QuotationRequest,
  QuotationStatus,
  Shipment,
  ShipmentStatus,
  ShippingMethod,
  TrackingEvent,
} from './types';
import { ValidationError, emailRegex } from './publicApi';

const TRIM = (s: string) => s.trim();
const isNonEmpty = (s: string) => TRIM(s).length > 0;

function requireFields(values: Record<string, unknown>, fields: string[]): void {
  for (const f of fields) {
    const v = values[f];
    if (typeof v !== 'string' || !isNonEmpty(v)) {
      throw new ValidationError(`Please complete all required fields (missing: ${f.replace(/_/g, ' ')}).`);
    }
  }
}

function requireEmail(value: string): string {
  const v = TRIM(value);
  if (!emailRegex.test(v)) throw new ValidationError('Please enter a valid email address.');
  return v;
}

function num(value: string | number | null | undefined, fallback = 0): number {
  const n = typeof value === 'number' ? value : Number(value ?? NaN);
  return Number.isFinite(n) ? n : fallback;
}

// ================= Auth =================

export async function signInAdmin(email: string, password: string): Promise<void> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: TRIM(email),
    password,
  });
  if (error) throw new Error('Incorrect email address or password. Please try again.');
  if (!data.user) throw new Error('Sign-in failed. Please try again.');
}

export async function signOutAdmin(): Promise<void> {
  await supabase.auth.signOut();
}

export async function getAdminProfile() {
  const { data: userData } = await supabase.auth.getUser();
  if (!userData?.user) return null;
  const { data: profile } = await supabase
    .from('administrator_profiles')
    .select('*')
    .eq('user_id', userData.user.id)
    .maybeSingle();
  return { user: userData.user, profile: profile ?? null };
}

export async function updateAdminProfile(
  userId: string,
  values: { display_name: string; email: string; phone: string },
): Promise<void> {
  requireFields({ display_name: values.display_name }, ['display_name']);
  const email = requireEmail(values.email);
  const { error } = await supabase
    .from('administrator_profiles')
    .update({
      display_name: TRIM(values.display_name),
      email,
      phone: TRIM(values.phone) || null,
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', userId);
  if (error) throw new Error('Could not save your profile. Please try again.');
}

export async function changePassword(currentPassword: string, newPassword: string): Promise<void> {
  if (newPassword.length < 8) {
    throw new ValidationError('The new password must be at least 8 characters long.');
  }
  const email = TRIM((await supabase.auth.getUser()).data.user?.email ?? '');
  if (!email) throw new Error('Your session has expired. Please sign in again.');
  const { error: verifyError } = await supabase.auth.signInWithPassword({ email, password: currentPassword });
  if (verifyError) throw new ValidationError('Your current password is incorrect.');
  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) throw new Error('Could not change your password. Please try again.');
}

// ================= Shipments =================

export interface ShipmentInput {
  sender_name: string;
  sender_email: string;
  sender_phone: string;
  sender_company: string;
  origin_country: string;
  origin_city: string;
  origin_address: string;
  recipient_name: string;
  recipient_email: string;
  recipient_phone: string;
  recipient_company: string;
  destination_country: string;
  destination_city: string;
  destination_address: string;
  current_location: string;
  shipping_method: ShippingMethod;
  package_description: string;
  package_weight_kg: string | number;
  package_dimensions: string;
  package_count: string | number;
  estimated_delivery_date: string;
  photo_url: string;
  admin_notes: string;
}

function shipmentPayload(input: ShipmentInput) {
  requireFields(
    {
      sender_name: input.sender_name,
      origin_country: input.origin_country,
      recipient_name: input.recipient_name,
      destination_country: input.destination_country,
      current_location: input.current_location,
      package_description: input.package_description,
    },
    ['sender_name', 'origin_country', 'recipient_name', 'destination_country', 'current_location', 'package_description'],
  );
  const weight = num(input.package_weight_kg, -1);
  if (weight < 0) throw new ValidationError('Please enter a valid package weight (0 or more).');
  const count = Math.trunc(num(input.package_count, 0));
  if (count <= 0) throw new ValidationError('The number of packages must be at least 1.');

  return {
    sender_name: TRIM(input.sender_name),
    sender_email: TRIM(input.sender_email) || null,
    sender_phone: TRIM(input.sender_phone) || null,
    sender_company: TRIM(input.sender_company) || null,
    origin_country: TRIM(input.origin_country),
    origin_city: TRIM(input.origin_city) || null,
    origin_address: TRIM(input.origin_address) || null,
    recipient_name: TRIM(input.recipient_name),
    recipient_email: TRIM(input.recipient_email) || null,
    recipient_phone: TRIM(input.recipient_phone) || null,
    recipient_company: TRIM(input.recipient_company) || null,
    destination_country: TRIM(input.destination_country),
    destination_city: TRIM(input.destination_city) || null,
    destination_address: TRIM(input.destination_address) || null,
    current_location: TRIM(input.current_location),
    shipping_method: input.shipping_method,
    package_description: TRIM(input.package_description),
    package_weight_kg: weight,
    package_dimensions: TRIM(input.package_dimensions) || null,
    package_count: count,
    estimated_delivery_date: input.estimated_delivery_date || null,
    photo_url: TRIM(input.photo_url) || null,
    admin_notes: TRIM(input.admin_notes) || null,
  };
}

export async function createShipment(input: ShipmentInput, initialNote?: string): Promise<Shipment> {
  const payload = shipmentPayload(input);
  const { data, error } = await supabase
    .from('shipments')
    .insert(payload)
    .select()
    .maybeSingle();
  if (error || !data) throw new Error('Could not create the shipment. Please try again.');

  await supabase.from('tracking_events').insert({
    shipment_id: data.id,
    status: 'Shipment Registered',
    location: data.current_location,
    description: initialNote?.trim()
      ? initialNote.trim()
      : 'Shipment registered with Northstar Global Logistics.',
  });

  return data as Shipment;
}

export async function updateShipment(id: string, input: ShipmentInput): Promise<void> {
  const { error } = await supabase
    .from('shipments')
    .update({ ...shipmentPayload(input), updated_at: new Date().toISOString() })
    .eq('id', id);
  if (error) throw new Error('Could not save the shipment. Please try again.');
}

export async function updateShipmentStatus(
  id: string,
  newStatus: ShipmentStatus,
  location: string,
  description: string,
): Promise<void> {
  requireFields({ location, description }, ['location', 'description']);
  const { error } = await supabase
    .from('shipments')
    .update({
      status: newStatus,
      current_location: TRIM(location),
      delivered_at: newStatus === 'Successfully Delivered' ? new Date().toISOString() : null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id);
  if (error) throw new Error('Could not update the shipment status. Please try again.');

  await addTrackingEvent(id, newStatus, location, description);
}

export async function addTrackingEvent(
  shipmentId: string,
  status: string,
  location: string,
  description: string,
  occurredAt?: string,
): Promise<void> {
  requireFields({ location, description }, ['location', 'description']);
  const { error } = await supabase.from('tracking_events').insert({
    shipment_id: shipmentId,
    status,
    location: TRIM(location),
    description: TRIM(description),
    ...(occurredAt ? { occurred_at: new Date(occurredAt).toISOString() } : {}),
  });
  if (error) throw new Error('Could not save the tracking update. Please try again.');
}

export async function deleteShipment(id: string): Promise<void> {
  const { error } = await supabase.from('shipments').delete().eq('id', id);
  if (error) throw new Error('Could not delete the shipment. Please try again.');
}

export async function listShipments(filters?: { search?: string; status?: string }): Promise<Shipment[]> {
  let query = supabase
    .from('shipments')
    .select('*')
    .order('created_at', { ascending: false });
  if (filters?.status && filters.status !== 'All') query = query.eq('status', filters.status);
  if (filters?.search && isNonEmpty(filters.search)) {
    const term = filters.search.replace(/[%,()]/g, '');
    if (isNonEmpty(term)) {
      query = query.or(
        `tracking_number.ilike.%${term}%,recipient_name.ilike.%${term}%,sender_name.ilike.%${term}%,destination_country.ilike.%${term}%`,
      );
    }
  }
  const { data, error } = await query;
  if (error) throw new Error('Could not load shipments. Please try again.');
  return (data ?? []) as Shipment[];
}

export async function getShipment(id: string): Promise<Shipment | null> {
  const { data } = await supabase.from('shipments').select('*').eq('id', id).maybeSingle();
  return (data as Shipment) ?? null;
}

export async function getTrackingEvents(shipmentId: string): Promise<TrackingEvent[]> {
  const { data } = await supabase
    .from('tracking_events')
    .select('*')
    .eq('shipment_id', shipmentId)
    .order('occurred_at', { ascending: false });
  return (data ?? []) as TrackingEvent[];
}

export async function uploadShipmentPhoto(file: File): Promise<string> {
  if (file.size > 10 * 1024 * 1024) throw new ValidationError('Photos must be 10 MB or smaller.');
  const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/heic'];
  if (!allowed.includes(file.type)) {
    throw new ValidationError('Photos must be a JPG, PNG, WebP or HEIC image.');
  }
  const ext = file.name.includes('.') ? file.name.split('.').pop()!.toLowerCase().slice(0, 5) : 'jpg';
  const path = `${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from('shipment-photos').upload(path, file, { upsert: false });
  if (error) throw new Error('Could not upload the photo. Please try again.');
  return path;
}

// ================= Customers =================

export async function listCustomers(search?: string): Promise<Customer[]> {
  let query = supabase
    .from('customers')
    .select('*')
    .order('created_at', { ascending: false });
  if (search && isNonEmpty(search)) {
    const term = search.replace(/[%,()]/g, '');
    if (isNonEmpty(term)) {
      query = query.or(`full_name.ilike.%${term}%,email.ilike.%${term}%,company_name.ilike.%${term}%`);
    }
  }
  const { data, error } = await query;
  if (error) throw new Error('Could not load customers. Please try again.');
  return (data ?? []) as Customer[];
}

// ================= Delivery requests =================

export async function listDeliveryRequests(status?: string): Promise<DeliveryRequest[]> {
  let query = supabase
    .from('delivery_requests')
    .select('*')
    .order('created_at', { ascending: false });
  if (status && status !== 'All') query = query.eq('status', status);
  const { data, error } = await query;
  if (error) throw new Error('Could not load delivery requests. Please try again.');
  return (data ?? []) as DeliveryRequest[];
}

export async function updateDeliveryRequestStatus(
  id: string,
  status: DeliveryRequestStatus,
  adminNotes?: string,
): Promise<void> {
  const { error } = await supabase
    .from('delivery_requests')
    .update({
      status,
      admin_notes: adminNotes?.trim() ? adminNotes.trim() : null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id);
  if (error) throw new Error('Could not update the delivery request. Please try again.');
}

export async function convertRequestToShipment(request: DeliveryRequest): Promise<Shipment> {
  const shipment = await createShipment(
    {
      sender_name: request.sender_full_name,
      sender_email: request.customer_email,
      sender_phone: request.sender_phone,
      sender_company: request.customer_company ?? '',
      origin_country: request.sender_country,
      origin_city: request.sender_city,
      origin_address: request.sender_address,
      recipient_name: request.recipient_full_name,
      recipient_email: request.customer_email,
      recipient_phone: request.recipient_phone,
      recipient_company: '',
      destination_country: request.recipient_country,
      destination_city: request.recipient_city,
      destination_address: request.recipient_address,
      current_location: request.sender_country,
      shipping_method: request.shipping_method as Shipment['shipping_method'],
      package_description: request.package_description,
      package_weight_kg: request.package_weight_kg,
      package_dimensions: request.package_dimensions ?? '',
      package_count: request.package_count,
      estimated_delivery_date: '',
      photo_url: '',
      admin_notes: `Created from delivery request ${request.booking_reference}.`,
    },
    `Converted from approved delivery request ${request.booking_reference}.`,
  );

  const { error } = await supabase
    .from('delivery_requests')
    .update({ status: 'Converted', shipment_id: shipment.id, updated_at: new Date().toISOString() })
    .eq('id', request.id);
  if (error) throw new Error('The shipment was created, but the request could not be marked as converted.');
  return shipment;
}

// ================= Quotations =================

export async function listQuotations(status?: string): Promise<QuotationRequest[]> {
  let query = supabase
    .from('quotation_requests')
    .select('*')
    .order('created_at', { ascending: false });
  if (status && status !== 'All') query = query.eq('status', status);
  const { data, error } = await query;
  if (error) throw new Error('Could not load quotation requests. Please try again.');
  return (data ?? []) as QuotationRequest[];
}

export async function updateQuotation(
  id: string,
  values: { status: QuotationStatus; admin_notes: string },
): Promise<void> {
  const { error } = await supabase
    .from('quotation_requests')
    .update({
      status: values.status,
      admin_notes: values.admin_notes.trim() || null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id);
  if (error) throw new Error('Could not update the quotation request. Please try again.');
}

// ================= Contact messages =================

export async function listContactMessages(status?: string): Promise<ContactMessage[]> {
  let query = supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false });
  if (status && status !== 'All') query = query.eq('status', status);
  const { data, error } = await query;
  if (error) throw new Error('Could not load messages. Please try again.');
  return (data ?? []) as ContactMessage[];
}

export async function updateContactMessage(
  id: string,
  values: { status: ContactMessageStatus; admin_notes: string },
): Promise<void> {
  const { error } = await supabase
    .from('contact_messages')
    .update({
      status: values.status,
      admin_notes: values.admin_notes.trim() || null,
    })
    .eq('id', id);
  if (error) throw new Error('Could not update the message. Please try again.');
}

// ================= Dashboard stats =================

export interface DashboardStats {
  totalShipments: number;
  inTransit: number;
  delivered: number;
  pending: number;
  deliveryRequests: number;
  pendingQuotations: number;
  newMessages: number;
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const [total, transit, delivered, pending, reqs, quotes, messages] = await Promise.all([
    supabase.from('shipments').select('id', { count: 'exact', head: true }),
    supabase.from('shipments').select('id', { count: 'exact', head: true }).in('status', [
      'Processing', 'Shipment Picked Up', 'Departed Origin Facility', 'In Transit',
      'Arrived at Destination Country', 'Customs Clearance', 'Customs Cleared', 'Out for Delivery',
    ]),
    supabase.from('shipments').select('id', { count: 'exact', head: true }).eq('status', 'Successfully Delivered'),
    supabase.from('shipments').select('id', { count: 'exact', head: true }).in('status', ['Shipment Registered', 'On Hold', 'Delivery Exception']),
    supabase.from('delivery_requests').select('id', { count: 'exact', head: true }).eq('status', 'Pending'),
    supabase.from('quotation_requests').select('id', { count: 'exact', head: true }).in('status', ['New', 'In Review']),
    supabase.from('contact_messages').select('id', { count: 'exact', head: true }).eq('status', 'New'),
  ]);
  return {
    totalShipments: total.count ?? 0,
    inTransit: transit.count ?? 0,
    delivered: delivered.count ?? 0,
    pending: pending.count ?? 0,
    deliveryRequests: reqs.count ?? 0,
    pendingQuotations: quotes.count ?? 0,
    newMessages: messages.count ?? 0,
  };
}

// ================= Site settings =================

export async function updateSiteSettings(values: {
  contact_email: string;
  contact_phone: string;
  business_hours: string;
}): Promise<void> {
  requireEmail(values.contact_email);
  const rows = (['contact_email', 'contact_phone', 'business_hours'] as const).map((key) => ({
    setting_key: key,
    setting_value: values[key].trim(),
  }));
  const { error } = await supabase.from('site_settings').upsert(rows, { onConflict: 'setting_key' });
  if (error) throw new Error('Could not save the contact settings. Please try again.');
}
