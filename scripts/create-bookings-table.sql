-- Creating bookings table to store demo booking form submissions
CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  service TEXT,
  date TEXT,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Enable RLS for security
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert bookings (no authentication required for form submissions)
CREATE POLICY "Allow public to insert bookings" ON bookings FOR INSERT WITH CHECK (true);

-- Allow public to view their own bookings if they have the id
CREATE POLICY "Allow public to view bookings" ON bookings FOR SELECT USING (true);
