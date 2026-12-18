export const SHIPMENT_STATUSES = [
  'Shipment Registered',
  'Processing',
  'Shipment Picked Up',
  'Departed Origin Facility',
  'In Transit',
  'Arrived at Destination Country',
  'Customs Clearance',
  'Customs Cleared',
  'Out for Delivery',
  'Successfully Delivered',
  'Delivery Exception',
  'On Hold',
] as const;

export type ShipmentStatus = (typeof SHIPMENT_STATUSES)[number];

export const SHIPMENT_STATUS_ORDER: Record<ShipmentStatus, number> = {
  'Shipment Registered': 1,
  'Processing': 2,
  'Shipment Picked Up': 3,
  'Departed Origin Facility': 4,
  'In Transit': 5,
  'Arrived at Destination Country': 6,
  'Customs Clearance': 7,
  'Customs Cleared': 8,
  'Out for Delivery': 9,
  'Successfully Delivered': 10,
  'Delivery Exception': 11,
  'On Hold': 12,
};

export const SHIPPING_METHODS = [
  'Air Freight',
  'Sea Freight',
  'Road Freight',
  'Courier Express',
  'International Courier',
] as const;

export type ShippingMethod = (typeof SHIPPING_METHODS)[number];

export const DELIVERY_REQUEST_STATUSES = ['Pending', 'Approved', 'Rejected', 'Converted'] as const;
export type DeliveryRequestStatus = (typeof DELIVERY_REQUEST_STATUSES)[number];

export const QUOTATION_STATUSES = ['New', 'In Review', 'Quoted', 'Completed', 'Declined'] as const;
export type QuotationStatus = (typeof QUOTATION_STATUSES)[number];

export const CONTACT_MESSAGE_STATUSES = ['New', 'Read', 'Replied', 'Closed'] as const;
export type ContactMessageStatus = (typeof CONTACT_MESSAGE_STATUSES)[number];

export interface Shipment {
  id: string;
  tracking_number: string;
  status: ShipmentStatus;
  sender_name: string;
  sender_email: string | null;
  sender_phone: string | null;
  sender_company: string | null;
  origin_country: string;
  origin_city: string | null;
  origin_address: string | null;
  recipient_name: string;
  recipient_email: string | null;
  recipient_phone: string | null;
  recipient_company: string | null;
  destination_country: string;
  destination_city: string | null;
  destination_address: string | null;
  current_location: string;
  shipping_method: ShippingMethod;
  package_description: string;
  package_weight_kg: number;
  package_dimensions: string | null;
  package_count: number;
  estimated_delivery_date: string | null;
  delivered_at: string | null;
  photo_url: string | null;
  admin_notes: string | null;
  customer_id: string | null;
  registered_at: string;
  created_at: string;
  updated_at: string;
}

export interface TrackingEvent {
  id: string;
  shipment_id: string;
  status: string;
  location: string | null;
  description: string;
  occurred_at: string;
  created_at: string;
}

export interface PublicTrackingResult {
  tracking_number: string;
  registered_at: string;
  origin_country: string;
  origin_city: string | null;
  destination_country: string;
  destination_city: string | null;
  current_location: string;
  shipping_method: string;
  package_description: string;
  package_weight_kg: number;
  package_count: number;
  estimated_delivery_date: string | null;
  status: string;
  delivered_at: string | null;
  history: {
    id: string;
    status: string;
    location: string | null;
    description: string;
    occurred_at: string;
  }[];
}

export interface DeliveryRequest {
  id: string;
  booking_reference: string;
  customer_full_name: string;
  customer_email: string;
  customer_phone: string;
  customer_company: string | null;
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
  package_weight_kg: number;
  package_dimensions: string | null;
  package_count: number;
  shipping_method: string;
  additional_instructions: string | null;
  status: DeliveryRequestStatus;
  admin_notes: string | null;
  shipment_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface QuotationRequest {
  id: string;
  reference: string;
  full_name: string;
  email: string;
  phone: string;
  origin_country: string;
  destination_country: string;
  cargo_description: string;
  cargo_type: string | null;
  weight_kg: number;
  dimensions: string | null;
  preferred_shipping_method: string;
  additional_information: string | null;
  status: QuotationStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface ContactMessage {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: ContactMessageStatus;
  admin_notes: string | null;
  created_at: string;
}

export interface Customer {
  id: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  company_name: string | null;
  address_line: string | null;
  city: string | null;
  postal_code: string | null;
  country: string | null;
  customer_type: 'sender' | 'recipient';
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface AdministratorProfile {
  id: string;
  user_id: string;
  display_name: string | null;
  email: string | null;
  phone: string | null;
  created_at: string;
  updated_at: string;
}

export interface SiteSetting {
  setting_key: string;
  setting_value: string;
  updated_at: string;
}
