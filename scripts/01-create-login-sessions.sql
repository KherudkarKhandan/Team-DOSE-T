-- Create login_sessions table for device-based login verification
CREATE TABLE IF NOT EXISTS login_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL UNIQUE,
  email TEXT NOT NULL,
  device_name TEXT,
  verified BOOLEAN DEFAULT FALSE,
  verified_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  expires_at TIMESTAMP DEFAULT NOW() + INTERVAL '15 minutes'
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_login_sessions_session_id ON login_sessions(session_id);
CREATE INDEX IF NOT EXISTS idx_login_sessions_email ON login_sessions(email);
CREATE INDEX IF NOT EXISTS idx_login_sessions_verified ON login_sessions(verified);

-- Enable RLS
ALTER TABLE login_sessions ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read and insert (for login flow)
CREATE POLICY "Allow public insert for login sessions" ON login_sessions
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public select for login sessions" ON login_sessions
  FOR SELECT
  USING (true);

-- Allow update only for verification
CREATE POLICY "Allow update for verification" ON login_sessions
  FOR UPDATE
  USING (true)
  WITH CHECK (true);
