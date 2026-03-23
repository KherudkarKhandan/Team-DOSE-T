-- Create training_videos table with new categories
CREATE TABLE IF NOT EXISTS training_videos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  category VARCHAR(50) NOT NULL,
  description TEXT NOT NULL,
  youtube_url VARCHAR(500) NOT NULL,
  duration_minutes INTEGER,
  thumbnail_url VARCHAR(500),
  difficulty_level VARCHAR(20),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on category for faster filtering
CREATE INDEX IF NOT EXISTS idx_training_videos_category ON training_videos(category);

-- Enable RLS
ALTER TABLE training_videos ENABLE ROW LEVEL SECURITY;

-- Create RLS policy to allow all authenticated users to view
CREATE POLICY "Allow authenticated users to view training videos" 
ON training_videos 
FOR SELECT 
USING (auth.role() = 'authenticated_user');
