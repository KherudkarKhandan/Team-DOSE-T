-- Enable RLS on login_sessions table
ALTER TABLE login_sessions ENABLE ROW LEVEL SECURITY;

-- Allow public update of sessions (for unauthenticated verification)
CREATE POLICY "Allow public verify session"
ON login_sessions
FOR UPDATE
USING (true)
WITH CHECK (true);

-- Allow public select (for checking session status)
CREATE POLICY "Allow public check session"
ON login_sessions
FOR SELECT
USING (true);

-- Allow public insert (for creating new sessions)
CREATE POLICY "Allow public create session"
ON login_sessions
FOR INSERT
WITH CHECK (true);
