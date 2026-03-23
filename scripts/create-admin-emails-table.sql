-- Create admin_emails table
CREATE TABLE admin_emails (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE admin_emails ENABLE ROW LEVEL SECURITY;

-- Create RLS policy to allow public to check admin emails
CREATE POLICY "Allow public to read admin emails"
ON admin_emails FOR SELECT
USING (true);

-- Insert the initial admin emails
INSERT INTO admin_emails (email) VALUES
  ('soni.bochkare@gmail.com'),
  ('prashantnraut@gmail.com')
ON CONFLICT (email) DO NOTHING;
