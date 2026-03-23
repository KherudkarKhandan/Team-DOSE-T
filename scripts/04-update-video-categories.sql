-- Remove the old category CHECK constraint and allow new categories
-- This migration updates the training_videos table to accept the new category values

-- Drop the old CHECK constraint that was limiting categories to strength, marathon, triathlon
ALTER TABLE training_videos DROP CONSTRAINT IF EXISTS training_videos_category_check;

-- Add the duration column if it doesn't exist
ALTER TABLE training_videos ADD COLUMN IF NOT EXISTS duration TEXT;

-- Optional: Add a new CHECK constraint with all allowed categories if you want to enforce validation at the database level
-- ALTER TABLE training_videos 
-- ADD CONSTRAINT training_videos_category_check 
-- CHECK (category IN ('Yoga', 'Cardio', 'Calisthenics', 'Plyometrics', 'Breathing Exercises', 'Warm-up', 'Cool-down', 'Strength'));

-- The table now accepts any category value as a text field and has duration support
