# Mailtrap Email Setup Guide

## What is Mailtrap?
Mailtrap is a free email testing and sandbox service that allows sending emails without domain verification. Perfect for development and production use with generous free limits.

## Features
- ✅ Free tier with 500 emails/month
- ✅ No domain verification needed
- ✅ Professional sandbox domain
- ✅ Easy API integration
- ✅ No restrictions on email content

## Quick Setup Steps

### 1. Create Mailtrap Account
- Visit https://mailtrap.io
- Click "Sign Up Free"
- Create account with your email
- Verify your email

### 2. Get Your API Token
- Log in to Mailtrap Dashboard
- Go to **Settings** → **API Tokens**
- Copy your **API Token** (looks like: `abc123def456...`)

### 3. Find Your Inbox ID
- Go to **Integrations** section
- Select the **SMTP** inbox
- Note down the **Inbox ID** (appears in the integration details)

### 4. Add to v0 Environment Variables
- In v0, click the **Settings** button (top right)
- Go to **Vars** section
- Add these environment variables:
  ```
  MAILTRAP_API_TOKEN = your_api_token_here
  MAILTRAP_INBOX_ID = your_inbox_id_here
  MAILTRAP_FROM_EMAIL = noreply@teamdose-t.com
  ```
- Click Save

### 5. Test It
- Go back to landing page
- Enter your email
- Click "Continue"
- Check your Mailtrap inbox for the OTP email

## Mailtrap Dashboard Features
- **Testing Inbox**: View all sent emails in web interface
- **Email Preview**: See how emails render
- **Email Log**: Track delivery status
- **Performance**: Monitor email sending stats

## Helpful Notes
- **Sandbox Domain**: Emails come from `mailtrap.io` domain (no verification needed)
- **From Address**: You can customize the sender name, emails still go to Mailtrap
- **Free Tier Limits**: 500 emails/month - plenty for testing
- **API Docs**: https://mailtrap.io/api/docs

## Integration Details
The application uses Mailtrap's Email Sending API to:
1. Generate OTP code
2. Send email with OTP via Mailtrap
3. User receives email in Mailtrap inbox
4. User enters OTP to verify
5. Access granted to dashboard

## Troubleshooting
- **Email not arriving**: Check Mailtrap dashboard inbox
- **API error**: Verify token and inbox ID are correct
- **Rate limit**: Free tier allows 500 emails/month
- **Domain issues**: Mailtrap handles all domain verification

Once set up, OTP emails will work perfectly with no additional configuration!
