-- Insert initial admin emails
INSERT INTO admin_emails (email, created_by, created_at) VALUES
('soni.bochkare@gmail.com', 'system', NOW()),
('prashantnraut@gmail.com', 'system', NOW())
ON CONFLICT (email) DO NOTHING;
