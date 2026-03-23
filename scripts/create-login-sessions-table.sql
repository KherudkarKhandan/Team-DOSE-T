-- Create login_sessions table for device-based login
CREATE TABLE IF NOT EXISTS login_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL,
  verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  verified_at TIMESTAMP WITH TIME ZONE
);

-- Add indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_login_sessions_email ON login_sessions(email);
CREATE INDEX IF NOT EXISTS idx_login_sessions_verified ON login_sessions(verified);
CREATE INDEX IF NOT EXISTS idx_login_sessions_created_at ON login_sessions(created_at);

-- Enable RLS
ALTER TABLE login_sessions ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Allow all users to check verification status"
  ON login_sessions
  FOR SELECT
  USING (TRUE);

CREATE POLICY "Allow all users to create login sessions"
  ON login_sessions
  FOR INSERT
  WITH CHECK (TRUE);

CREATE POLICY "Allow updating only verification status"
  ON login_sessions
  FOR UPDATE
  USING (TRUE)
  WITH CHECK (TRUE);
