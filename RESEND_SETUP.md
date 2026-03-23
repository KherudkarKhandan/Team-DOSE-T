# Resend Email Setup Guide

## Quick Start

Team Dose-T uses Resend to send OTP (One-Time Password) emails for authentication.

## Setup Steps

### 1. Create a Resend Account
- Go to https://resend.com
- Sign up for a free account
- Verify your email

### 2. Get Your API Key
- Navigate to the Dashboard
- Go to "API Keys" section
- Copy your API key (starts with `re_`)

### 3. Add Environment Variables

Add the following to your Vercel project:

**Settings > Environment Variables**

```
RESEND_API_KEY=re_your_api_key_here
RESEND_FROM_EMAIL=noreply@teamdose-t.com
```

### 4. Test Email Sending

Once configured, the OTP emails will automatically send when users request them.

## How It Works

1. User enters their email on the landing page
2. System generates a 6-digit OTP
3. OTP is stored in Supabase database
4. OTP is sent via email using Resend API
5. User receives email and enters OTP
6. System verifies and grants access

## Email Template

The OTP email includes:
- Team Dose-T branding
- 6-digit code in large, clear font
- 10-minute expiration notice
- Instructions not to share the code

## Troubleshooting

### Email Not Arriving
- Check spam/junk folder
- Verify RESEND_API_KEY is correctly set
- Check Resend dashboard for delivery status

### API Key Issues
- Ensure key starts with `re_`
- Key must be kept private (don't commit to git)
- Regenerate if accidentally exposed

### Rate Limiting
- Resend has generous free tier (100 emails/day)
- Production plans available for higher volume

## Production Considerations

- Set up a branded sender email (verified domain)
- Consider email templates for consistency
- Monitor delivery rates and bounces
- Handle retry logic for failed sends

## Support

- Resend Docs: https://resend.com/docs
- Team Dose-T Issues: Contact development team
