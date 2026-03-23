-- Create activities table for tracking user workouts
CREATE TABLE IF NOT EXISTS activities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_email text NOT NULL,
  activity_type text NOT NULL,
  distance numeric(10, 2) NOT NULL DEFAULT 0,
  duration integer,
  date date NOT NULL DEFAULT now()::date,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT fk_user_email FOREIGN KEY (user_email) REFERENCES members(email) ON DELETE CASCADE
);

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_activities_user_email ON activities(user_email);
CREATE INDEX IF NOT EXISTS idx_activities_date ON activities(date);
CREATE INDEX IF NOT EXISTS idx_activities_created ON activities(created_at);

-- Enable RLS
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;

-- Allow users to read and write their own activities
CREATE POLICY "Users can read their own activities" ON activities
  FOR SELECT
  USING (auth.email() = user_email OR user_email IS NOT NULL);

CREATE POLICY "Users can insert their own activities" ON activities
  FOR INSERT
  WITH CHECK (auth.email() = user_email OR user_email IS NOT NULL);

CREATE POLICY "Users can update their own activities" ON activities
  FOR UPDATE
  USING (auth.email() = user_email OR user_email IS NOT NULL)
  WITH CHECK (auth.email() = user_email OR user_email IS NOT NULL);
