-- Add missing columns to login_sessions table for device-based login
ALTER TABLE login_sessions ADD COLUMN IF NOT EXISTS session_id UUID UNIQUE DEFAULT gen_random_uuid();
ALTER TABLE login_sessions ADD COLUMN IF NOT EXISTS device_name TEXT;
ALTER TABLE login_sessions ADD COLUMN IF NOT EXISTS expires_at TIMESTAMP DEFAULT NOW() + INTERVAL '15 minutes';

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_login_sessions_session_id ON login_sessions(session_id);
CREATE INDEX IF NOT EXISTS idx_login_sessions_expires_at ON login_sessions(expires_at);
