# Team Dose-T - Admin Quick Start Guide

## 🔑 Authentication Workflow Overview

Your platform now has a complete email + OTP authentication system. Here's what happens:

### The 5-Step Flow

```
┌─────────────────────────────────────────────────────────────┐
│ 1️⃣  USER ENTERS EMAIL                                       │
│    → Landing page (/)                                       │
│    → Email input form                                       │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 2️⃣  SYSTEM CHECKS & GENERATES OTP                           │
│    → Verify email exists in members table                   │
│    → Generate 6-digit OTP                                   │
│    → Store in otp_verifications table (10 min expiry)       │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 3️⃣  USER RECEIVES OTP                                       │
│    → Email sent with OTP (ready to configure)               │
│    → OR check console log in development                    │
│    → Redirected to verification page                        │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 4️⃣  USER VERIFIES OTP                                       │
│    → Enter 6-digit code                                     │
│    → System validates against database                      │
│    → OTP marked as verified (can't reuse)                   │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 5️⃣  USER ACCESSES DASHBOARD                                 │
│    → Session created with member data                       │
│    → Access to all member features                          │
│    → Can log activities, view videos, events, etc.          │
└─────────────────────────────────────────────────────────────┘
```

## 📱 User Experiences

### ✅ For Registered Members
1. Visit `/`
2. Enter registered email
3. Check email for OTP (or console in dev)
4. Enter OTP on verification page
5. Gain full dashboard access

### ❌ For Non-Members
1. Visit `/`
2. Enter unregistered email
3. See workflow instructions with 5 steps to join
4. Option to contact Team Dose-T

## 🗄️ Database Tables

### `members` (Your existing table)
```sql
CREATE TABLE members (
  id UUID PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### `otp_verifications` (Created automatically)
```sql
CREATE TABLE otp_verifications (
  id UUID PRIMARY KEY,
  email TEXT NOT NULL,
  otp TEXT NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## 🔧 Configuration & Customization

### Change OTP Expiration Time
Edit `/lib/otp-utils.ts`, line 21:
```typescript
// Currently: 10 minutes
const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString()
// Change to: 5 minutes (5 * 60 * 1000)
// Change to: 15 minutes (15 * 60 * 1000)
```

### Change Resend Cooldown
Edit `/app/auth/verify-otp/page.tsx`, line 96:
```typescript
// Currently: 60 seconds
setTimeLeft(60)
// Change to: 30 seconds
// Change to: 120 seconds
```

### Change OTP Length
Edit `/lib/otp-utils.ts`, line 5:
```typescript
// Currently: 6 digits
// Change Math.floor(100000 + ...) for different length
// 4 digits: Math.floor(1000 + Math.random() * 9000)
// 8 digits: Math.floor(10000000 + Math.random() * 90000000)
```

## 📧 Email Service Integration

Your system is ready for email integration. Choose a service:

### Option 1: Resend (Recommended)
```bash
npm install resend
```

Update `/app/actions/auth.ts`:
```typescript
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

// In requestOTP function, replace console.log with:
await resend.emails.send({
  from: 'noreply@teamdose-t.com',
  to: email,
  subject: 'Your Team Dose-T Verification Code',
  html: `<h1>${otp}</h1><p>Valid for 10 minutes</p>`
});
```

### Option 2: SendGrid
```bash
npm install @sendgrid/mail
```

### Option 3: AWS SES
Use AWS SDK for email delivery

## 🔒 Security Checklist

- ✅ OTPs expire after 10 minutes
- ✅ Used OTPs cannot be reused
- ✅ Email validation on both client and server
- ✅ Session data cleared on logout
- ✅ No passwords stored (OTP-based only)
- ⚠️ TODO: Add rate limiting on OTP requests
- ⚠️ TODO: Add HTTPS enforcement in production

## 📊 Monitoring OTPs

To check pending OTPs in Supabase dashboard:
```sql
SELECT * FROM otp_verifications 
WHERE is_verified = FALSE 
AND expires_at > NOW();
```

To clean up expired OTPs:
```sql
DELETE FROM otp_verifications 
WHERE expires_at < NOW();
```

## 🚀 Deployment Checklist

- [ ] Add RESEND_API_KEY or email service key to environment variables
- [ ] Update email templates with your branding
- [ ] Test complete flow with real email addresses
- [ ] Set up monitoring for failed OTP attempts
- [ ] Configure rate limiting on OTP generation
- [ ] Update privacy policy mentioning OTP usage
- [ ] Test logout and session clearing
- [ ] Verify member-only routes require authentication

## 🐛 Troubleshooting

### "Email not registered"
- User's email is not in the `members` table
- Check Supabase members table for correct email entry
- Email check is case-insensitive (automatic)

### OTP not appearing
- Check browser console (OTP logged there)
- Email service not configured yet
- Check RESEND_API_KEY environment variable

### Can't access dashboard
- Session data may have been cleared
- Try logging in again
- Check browser sessionStorage in dev tools

### Resend OTP button disabled
- 60-second cooldown is active
- Wait for timer to complete
- Button becomes active after cooldown

## 📞 Support

For issues:
1. Check debug logs in console
2. Verify Supabase connection
3. Check environment variables
4. Review AUTHENTICATION.md and EMAIL_OTP_SETUP.md

## 📚 Full Documentation

- See `AUTHENTICATION.md` for detailed auth flow
- See `EMAIL_OTP_SETUP.md` for implementation details
- Check `/app/actions/auth.ts` for server-side logic
- Check `/lib/otp-utils.ts` for utility functions
