# Team Dose-T Platform - Email + OTP Authentication Implementation

## ✅ What's Been Implemented

### 1. **Email Entry with OTP Flow**
   - Landing page (`/`) with email input
   - Integration with `requestOTP` server action
   - Automatic OTP generation (6-digit random code)
   - OTP expiration after 10 minutes

### 2. **OTP Verification Page** (`/auth/verify-otp`)
   - Clean, user-friendly OTP input form
   - Real-time input validation (6 digits only)
   - Resend functionality with 60-second cooldown
   - Clear error messaging
   - "Use different email" option to go back

### 3. **Database Schema**
   - Created `otp_verifications` table with:
     - `email`: User's email
     - `otp`: Generated 6-digit code
     - `expires_at`: Expiration timestamp (10 minutes)
     - `is_verified`: Tracking verified OTPs
     - `created_at`: Record creation time

### 4. **Member Authentication**
   - Checks email exists in `members` table
   - Validates OTP against database
   - Creates session with member data:
     - `memberEmail`
     - `memberName`
     - `memberId`

### 5. **Non-Member Workflow**
   - Shows structured workflow with 5 steps:
     1. Contact Team Dose-T to register
     2. Receive membership confirmation
     3. Return and log in with email
     4. Verify with OTP
     5. Access dashboard
   - Link to join Team Dose-T

### 6. **Landing Page Enhancement**
   - Added "How It Works" section showing 5-step process
   - Visual flow with step numbers and descriptions
   - Clear CTA for both members and non-members

### 7. **Logout & Session Management**
   - Clears all session data on logout
   - Removes: `memberEmail`, `memberName`, `memberId`, `authEmail`
   - Redirects to home page

## 📁 New Files Created

```
/lib/otp-utils.ts                 - OTP utilities (generate, store, verify)
/app/actions/auth.ts              - Server action for requestOTP
/app/auth/verify-otp/page.tsx     - OTP verification page
/scripts/create-otp-table.sql     - Database migration
/AUTHENTICATION.md                - Detailed auth documentation
```

## 📝 Modified Files

```
/components/email-entry-form.tsx   - Updated to use requestOTP
/app/page.tsx                      - Added workflow section and non-member page
/components/dashboard-nav.tsx      - Updated logout to clear all session data
```

## 🔄 Authentication Flow (Step-by-Step)

### User Journey for Members:
1. User visits `/` and enters their email
2. `requestOTP` server action checks if email exists in `members` table
3. If found, OTP is generated and stored in `otp_verifications` table
4. User is redirected to `/auth/verify-otp`
5. User enters the 6-digit OTP they received
6. OTP is validated and marked as verified
7. Member data is loaded from `members` table
8. Session storage is populated with member details
9. User is redirected to `/dashboard`

### Non-Member Journey:
1. User visits `/` and enters unregistered email
2. `requestOTP` returns error: "Email not registered"
3. User sees workflow with steps to join
4. User can click "Join Team Dose-T" to contact for registration

## 🔐 Security Features

✅ OTPs expire after 10 minutes (configurable)
✅ Used OTPs marked as verified (no reuse)
✅ Email validation on both client and server
✅ Session data stored in browser memory only (sessionStorage)
✅ Parameterized SQL queries (Supabase handles this)
✅ Logout clears all sensitive session data

## 🚀 Ready for Email Integration

Current setup logs OTP to console for testing. To enable email delivery:

1. **Choose email service**: Resend, SendGrid, AWS SES, etc.
2. **Update `/app/actions/auth.ts`**:
   ```typescript
   // Replace console.log with actual email send
   const response = await emailService.send({
     to: email,
     subject: 'Your Team Dose-T OTP',
     html: `Your verification code is: ${otp}`
   })
   ```
3. **Add environment variables** for API keys
4. **Update `/lib/otp-utils.ts`** sendOTPEmail function if needed

## 🧪 Testing the Flow

1. **For Registered Members**:
   - Go to `/`
   - Enter email of someone in the `members` table
   - Check console for OTP
   - Enter OTP on verification page
   - Should see dashboard

2. **For Non-Registered Email**:
   - Go to `/`
   - Enter random email
   - Should see workflow instructions

3. **OTP Expiration**:
   - Wait 10+ minutes after OTP is generated
   - Try to verify with old OTP
   - Should see "expired" error

## 📊 Database Queries Used

The implementation uses these key Supabase queries:
- `members.select()` - Get member info
- `otp_verifications.insert()` - Store new OTP
- `otp_verifications.select()` - Retrieve and verify OTP
- `otp_verifications.update()` - Mark as verified
- `otp_verifications.delete()` - Clean up expired OTPs

All queries support email-based lookups and secure verification.
