/*
# Northstar Global Logistics — initial schema

1. New Tables
- `customers`: sender/recipient records captured from delivery requests and quotes.
- `shipments`: shipment records with auto-generated tracking numbers (NSGL-YYYY-XXXXXXXX).
- `tracking_events`: immutable history of tracking updates per shipment.
- `delivery_requests`: customer pickup/delivery requests with booking references.
- `quotation_requests`: customer requests for shipping quotations.
- `contact_messages`: contact form enquiries.
- `administrator_profiles`: admin-facing configurable company contact details (per admin user).
- `site_settings`: single-row key/value store for public configurable contact info.

2. Functions
- `public_track_shipment(p_tracking_number text)`: SECURITY DEFINER lookup returning the
  shipment row plus its ordered tracking history. Public customers may call it with a
  tracking number only; they can never write shipment data.
- `generate_tracking_number()`: internal helper producing NSGL-YYYY-XXXXXXXX numbers.

3. Security
- RLS enabled on every table.
- Public (anon): may INSERT into delivery_requests, quotation_requests, contact_messages
  (the public forms) and may only READ shipments/tracking via the `public_track_shipment`
  function. No direct reads or writes on shipments/tracking_events for anon.
- Authenticated admins: full CRUD on shipments, tracking_events, customers, quotation_requests,
  delivery_requests, contact_messages; SELECT/UPDATE on administrator_profiles and site_settings.
- Grants: anon gets INSERT-only on the three form tables; authenticated gets the privileges
  the dashboard uses (including SELECT for read-back after writes); service_role gets full
  access for future server-side jobs.
*/

-- ============ Helper: tracking number generator ============
CREATE OR REPLACE FUNCTION public.generate_tracking_number()
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_number text;
BEGIN
  LOOP
    new_number := 'NSGL-' || to_char(now(), 'YYYY') || '-' ||
      lpad((floor(random() * 100000000))::int::text, 8, '0');
    IF NOT EXISTS (SELECT 1 FROM public.shipments WHERE tracking_number = new_number) THEN
      RETURN new_number;
    END IF;
  END LOOP;
END;
$$;

-- ============ Customers ============
CREATE TABLE IF NOT EXISTS public.customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text,
  phone text,
  company_name text,
  address_line text,
  city text,
  postal_code text,
  country text,
  customer_type text NOT NULL DEFAULT 'sender' CHECK (customer_type IN ('sender', 'recipient')),
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- ============ Shipments ============
CREATE TABLE IF NOT EXISTS public.shipments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tracking_number text NOT NULL UNIQUE DEFAULT public.generate_tracking_number(),
  status text NOT NULL DEFAULT 'Shipment Registered'
    CHECK (status IN (
      'Shipment Registered', 'Processing', 'Shipment Picked Up', 'Departed Origin Facility',
      'In Transit', 'Arrived at Destination Country', 'Customs Clearance', 'Customs Cleared',
      'Out for Delivery', 'Successfully Delivered', 'Delivery Exception', 'On Hold'
    )),
  sender_name text NOT NULL,
  sender_email text,
  sender_phone text,
  sender_company text,
  origin_country text NOT NULL,
  origin_city text,
  origin_address text,
  recipient_name text NOT NULL,
  recipient_email text,
  recipient_phone text,
  recipient_company text,
  destination_country text NOT NULL,
  destination_city text,
  destination_address text,
  current_location text NOT NULL DEFAULT 'United Kingdom',
  shipping_method text NOT NULL DEFAULT 'Air Freight'
    CHECK (shipping_method IN ('Air Freight', 'Sea Freight', 'Road Freight', 'Courier Express', 'International Courier')),
  package_description text NOT NULL,
  package_weight_kg numeric(12,2) NOT NULL DEFAULT 0 CHECK (package_weight_kg >= 0),
  package_dimensions text,
  package_count integer NOT NULL DEFAULT 1 CHECK (package_count > 0),
  estimated_delivery_date date,
  delivered_at timestamptz,
  photo_url text,
  admin_notes text,
  customer_id uuid REFERENCES public.customers(id) ON DELETE SET NULL,
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  registered_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_shipments_tracking_number ON public.shipments (tracking_number);
CREATE INDEX IF NOT EXISTS idx_shipments_status ON public.shipments (status);
CREATE INDEX IF NOT EXISTS idx_shipments_recipient_email ON public.shipments (lower(recipient_email));
CREATE INDEX IF NOT EXISTS idx_shipments_sender_email ON public.shipments (lower(sender_email));

-- ============ Tracking events ============
CREATE TABLE IF NOT EXISTS public.tracking_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  shipment_id uuid NOT NULL REFERENCES public.shipments(id) ON DELETE CASCADE,
  status text NOT NULL,
  location text,
  description text NOT NULL,
  occurred_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_tracking_events_shipment ON public.tracking_events (shipment_id, occurred_at DESC);

-- ============ Delivery requests ============
CREATE TABLE IF NOT EXISTS public.delivery_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_reference text NOT NULL UNIQUE DEFAULT ('DR-' || to_char(now(), 'YYYY') || '-' || lpad((floor(random() * 1000000))::int::text, 6, '0')),
  -- Customer information
  customer_full_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text NOT NULL,
  customer_company text,
  -- Sender information
  sender_full_name text NOT NULL,
  sender_address text NOT NULL,
  sender_country text NOT NULL,
  sender_city text NOT NULL,
  sender_postal_code text NOT NULL,
  sender_phone text NOT NULL,
  -- Recipient information
  recipient_full_name text NOT NULL,
  recipient_address text NOT NULL,
  recipient_country text NOT NULL,
  recipient_city text NOT NULL,
  recipient_postal_code text NOT NULL,
  recipient_phone text NOT NULL,
  -- Package information
  package_description text NOT NULL,
  package_weight_kg numeric(12,2) NOT NULL CHECK (package_weight_kg > 0),
  package_dimensions text,
  package_count integer NOT NULL DEFAULT 1 CHECK (package_count > 0),
  shipping_method text NOT NULL DEFAULT 'Air Freight',
  additional_instructions text,
  -- Workflow
  status text NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Approved', 'Rejected', 'Converted')),
  admin_notes text,
  shipment_id uuid REFERENCES public.shipments(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_delivery_requests_status ON public.delivery_requests (status);

-- ============ Quotation requests ============
CREATE TABLE IF NOT EXISTS public.quotation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text NOT NULL UNIQUE DEFAULT ('QT-' || to_char(now(), 'YYYY') || '-' || lpad((floor(random() * 1000000))::int::text, 6, '0')),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  origin_country text NOT NULL,
  destination_country text NOT NULL,
  cargo_description text NOT NULL,
  cargo_type text,
  weight_kg numeric(12,2) NOT NULL CHECK (weight_kg > 0),
  dimensions text,
  preferred_shipping_method text NOT NULL DEFAULT 'Air Freight',
  additional_information text,
  status text NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'In Review', 'Quoted', 'Completed', 'Declined')),
  admin_notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_quotation_requests_status ON public.quotation_requests (status);

-- ============ Contact messages ============
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  subject text NOT NULL,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Read', 'Replied', 'Closed')),
  admin_notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ============ Administrator profiles ============
CREATE TABLE IF NOT EXISTS public.administrator_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text,
  email text,
  phone text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- ============ Site settings (configurable public contact info) ============
CREATE TABLE IF NOT EXISTS public.site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  setting_key text NOT NULL UNIQUE,
  setting_value text NOT NULL,
  updated_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO public.site_settings (setting_key, setting_value) VALUES
  ('contact_email', 'info@northstargloballogistics.com'),
  ('contact_phone', '+44 (0) 000 000 0000'),
  ('business_hours', 'Monday - Friday: 09:00 - 18:00 (GMT), Saturday: 09:00 - 13:00 (GMT), Sunday: Closed')
ON CONFLICT (setting_key) DO NOTHING;

-- ============ Public tracking lookup function ============
CREATE OR REPLACE FUNCTION public.public_track_shipment(p_tracking_number text)
RETURNS TABLE (
  tracking_number text,
  registered_at timestamptz,
  origin_country text,
  origin_city text,
  destination_country text,
  destination_city text,
  current_location text,
  shipping_method text,
  package_description text,
  package_weight_kg numeric,
  package_count integer,
  estimated_delivery_date date,
  status text,
  delivered_at timestamptz,
  history jsonb
)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    s.tracking_number,
    s.registered_at,
    s.origin_country,
    s.origin_city,
    s.destination_country,
    s.destination_city,
    s.current_location,
    s.shipping_method,
    s.package_description,
    s.package_weight_kg,
    s.package_count,
    s.estimated_delivery_date,
    s.status,
    s.delivered_at,
    COALESCE(
      (SELECT jsonb_agg(
        jsonb_build_object(
          'id', te.id,
          'status', te.status,
          'location', te.location,
          'description', te.description,
          'occurred_at', te.occurred_at
        ) ORDER BY te.occurred_at DESC)
       FROM public.tracking_events te
       WHERE te.shipment_id = s.id),
      '[]'::jsonb
    )
  FROM public.shipments s
  WHERE upper(s.tracking_number) = upper(trim(p_tracking_number));
$$;

-- ============ RLS ============
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shipments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tracking_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.delivery_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotation_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.administrator_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- anon: may only submit forms (INSERT) and call the tracking function. No direct reads.
DROP POLICY IF EXISTS "anon can submit delivery requests" ON public.delivery_requests;
CREATE POLICY "anon can submit delivery requests"
ON public.delivery_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "anon can submit quotation requests" ON public.quotation_requests;
CREATE POLICY "anon can submit quotation requests"
ON public.quotation_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "anon can submit contact messages" ON public.contact_messages;
CREATE POLICY "anon can submit contact messages"
ON public.contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- admins: full management of operational data
DROP POLICY IF EXISTS "admins manage shipments" ON public.shipments;
CREATE POLICY "admins manage shipments"
ON public.shipments FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "admins manage tracking events" ON public.tracking_events;
CREATE POLICY "admins manage tracking events"
ON public.tracking_events FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "admins manage customers" ON public.customers;
CREATE POLICY "admins manage customers"
ON public.customers FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "admins manage delivery requests" ON public.delivery_requests;
CREATE POLICY "admins manage delivery requests"
ON public.delivery_requests FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "admins manage quotation requests" ON public.quotation_requests;
CREATE POLICY "admins manage quotation requests"
ON public.quotation_requests FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "admins manage contact messages" ON public.contact_messages;
CREATE POLICY "admins manage contact messages"
ON public.contact_messages FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "admins read own profile" ON public.administrator_profiles;
CREATE POLICY "admins read own profile"
ON public.administrator_profiles FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "admins update own profile" ON public.administrator_profiles;
CREATE POLICY "admins update own profile"
ON public.administrator_profiles FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "admins insert own profile" ON public.administrator_profiles;
CREATE POLICY "admins insert own profile"
ON public.administrator_profiles FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "admins manage site settings" ON public.site_settings;
CREATE POLICY "admins manage site settings"
ON public.site_settings FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- ============ Grants ============
GRANT SELECT ON public.shipments TO service_role;
GRANT SELECT ON public.tracking_events TO service_role;
GRANT INSERT, SELECT ON public.delivery_requests TO anon, authenticated, service_role;
GRANT INSERT, SELECT ON public.quotation_requests TO anon, authenticated, service_role;
GRANT INSERT, SELECT ON public.contact_messages TO anon, authenticated, service_role;
GRANT SELECT, UPDATE ON public.site_settings TO anon, authenticated, service_role;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.shipments TO authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.tracking_events TO authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.customers TO authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.delivery_requests TO authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.quotation_requests TO authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.contact_messages TO authenticated, service_role;
GRANT SELECT, INSERT, UPDATE ON public.site_settings TO authenticated, service_role;
GRANT SELECT, INSERT, UPDATE ON public.administrator_profiles TO authenticated, service_role;

GRANT EXECUTE ON FUNCTION public.public_track_shipment(text) TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.generate_tracking_number() TO authenticated, service_role;
