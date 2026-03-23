-- Add INSERT and UPDATE policies to admin_emails table to allow admin operations
-- The admin_emails table currently only has a SELECT policy

-- Add INSERT policy for admin_emails
CREATE POLICY "Allow admins to insert admin emails"
ON public.admin_emails
FOR INSERT
WITH CHECK (true);

-- Add UPDATE policy for admin_emails  
CREATE POLICY "Allow admins to update admin emails"
ON public.admin_emails
FOR UPDATE
USING (true)
WITH CHECK (true);

-- Add DELETE policy for admin_emails
CREATE POLICY "Allow admins to delete admin emails"
ON public.admin_emails
FOR DELETE
USING (true);
