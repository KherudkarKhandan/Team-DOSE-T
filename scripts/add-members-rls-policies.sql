-- Add INSERT policy for members table (allow service role to insert)
CREATE POLICY "Allow admins to insert members" ON members
FOR INSERT
WITH CHECK (auth.role() = 'authenticated' OR auth.role() = 'service_role');

-- Add UPDATE policy for members table (allow service role to update)
CREATE POLICY "Allow admins to update members" ON members
FOR UPDATE
USING (auth.role() = 'authenticated' OR auth.role() = 'service_role')
WITH CHECK (auth.role() = 'authenticated' OR auth.role() = 'service_role');

-- Add DELETE policy for members table (allow service role to delete)
CREATE POLICY "Allow admins to delete members" ON members
FOR DELETE
USING (auth.role() = 'authenticated' OR auth.role() = 'service_role');
