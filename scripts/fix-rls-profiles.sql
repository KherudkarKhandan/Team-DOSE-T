-- Drop existing policy if it exists and create new SELECT policy
DROP POLICY IF EXISTS "Allow read profiles" ON profiles;

-- Create SELECT policy to allow reading profiles
CREATE POLICY "Allow read profiles"
ON profiles
FOR SELECT
USING (true);
