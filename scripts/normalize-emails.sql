-- STEP 6: DATABASE CLEANUP - Normalize all emails
-- Run this in Supabase SQL editor to ensure consistency

-- First, let's check for any case mismatches
SELECT 'profiles' as table_name, email FROM profiles
UNION ALL
SELECT 'members' as table_name, email FROM members
ORDER BY email;

-- Normalize emails in profiles table
UPDATE profiles 
SET email = LOWER(TRIM(email))
WHERE email IS NOT NULL AND email != LOWER(TRIM(email));

-- Normalize emails in members table  
UPDATE members
SET email = LOWER(TRIM(email))
WHERE email IS NOT NULL AND email != LOWER(TRIM(email));

-- Verify the normalization worked
SELECT 'After cleanup - profiles' as check_type, COUNT(*) as total, COUNT(DISTINCT LOWER(email)) as unique_lower_emails FROM profiles
UNION ALL
SELECT 'After cleanup - members' as check_type, COUNT(*) as total, COUNT(DISTINCT LOWER(email)) as unique_lower_emails FROM members;
