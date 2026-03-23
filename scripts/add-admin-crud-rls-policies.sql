-- Add RLS policies for training_videos table to allow INSERT, UPDATE, DELETE
CREATE POLICY "Allow admins to insert training videos"
ON public.training_videos
FOR INSERT
WITH CHECK (true);

CREATE POLICY "Allow admins to update training videos"
ON public.training_videos
FOR UPDATE
USING (true)
WITH CHECK (true);

CREATE POLICY "Allow admins to delete training videos"
ON public.training_videos
FOR DELETE
USING (true);

-- Add RLS policies for events table to allow INSERT, UPDATE, DELETE
CREATE POLICY "Allow admins to insert events"
ON public.events
FOR INSERT
WITH CHECK (true);

CREATE POLICY "Allow admins to update events"
ON public.events
FOR UPDATE
USING (true)
WITH CHECK (true);

CREATE POLICY "Allow admins to delete events"
ON public.events
FOR DELETE
USING (true);

-- Add RLS policies for coach_messages table to allow INSERT, UPDATE, DELETE
CREATE POLICY "Allow admins to insert coach messages"
ON public.coach_messages
FOR INSERT
WITH CHECK (true);

CREATE POLICY "Allow admins to update coach messages"
ON public.coach_messages
FOR UPDATE
USING (true)
WITH CHECK (true);

CREATE POLICY "Allow admins to delete coach messages"
ON public.coach_messages
FOR DELETE
USING (true);
