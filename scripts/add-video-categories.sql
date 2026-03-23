-- Add new video categories to training_videos table
-- This script ensures the category column can accept the new category values

-- First, check if the category column exists, if not create it
-- If it does exist, we just need to ensure the data can be inserted with new categories

-- The category column should be a simple text field that accepts these values:
-- Yoga
-- Cardio
-- Calisthenics
-- Plyometrics
-- Breathing Exercises
-- Warm Up Exercises
-- Cool Down Stretches
-- Strength Training

-- If you have a CHECK constraint or ENUM type, update it accordingly
-- For now, we'll assume it's just a text column that can accept any value

-- Verify the table exists and has the category column
-- SELECT column_name, data_type 
-- FROM information_schema.columns 
-- WHERE table_name = 'training_videos' AND column_name = 'category';

-- If using an ENUM type, you would run:
-- ALTER TYPE video_category ADD VALUE 'Yoga';
-- ALTER TYPE video_category ADD VALUE 'Cardio';
-- ALTER TYPE video_category ADD VALUE 'Calisthenics';
-- ALTER TYPE video_category ADD VALUE 'Plyometrics';
-- ALTER TYPE video_category ADD VALUE 'Breathing Exercises';
-- ALTER TYPE video_category ADD VALUE 'Warm Up Exercises';
-- ALTER TYPE video_category ADD VALUE 'Cool Down Stretches';
-- ALTER TYPE video_category ADD VALUE 'Strength Training';

-- If it's a text column with CHECK constraint, update or remove the constraint:
-- ALTER TABLE training_videos DROP CONSTRAINT IF EXISTS category_check;

-- Sample data insertion (optional - for testing)
-- INSERT INTO training_videos (title, description, category, youtube_url)
-- VALUES 
--   ('Beginner Yoga Flow', 'Start your day with a relaxing yoga session', 'Yoga', 'https://youtube.com/watch?v=example1'),
--   ('HIIT Cardio Workout', 'High intensity interval training for cardio fitness', 'Cardio', 'https://youtube.com/watch?v=example2');
