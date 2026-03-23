# Team Dose-T Workflow Diagram

## Complete Authentication & Access Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    TEAM DOSE-T PLATFORM WORKFLOW                           │
└─────────────────────────────────────────────────────────────────────────────┘

                            START
                              ↓
                    ┌──────────────────┐
                    │   User visits    │
                    │   Landing Page   │
                    │    "/" Route     │
                    └──────────────────┘
                              ↓
                    ┌──────────────────┐
                    │  Enter Email &   │
                    │   Click Submit   │
                    └──────────────────┘
                              ↓
                    ┌──────────────────┐
                    │  Server Action:  │
                    │  requestOTP()    │
                    └──────────────────┘
                              ↓
                    ┌──────────────────┐
                    │ Check Email in   │
                    │   Members Table  │
                    └──────────────────┘
                         ↙      ↘
                        /        \
                  Email Found?   Email Not Found
                      /              \
                     ↓                ↓
        ┌─────────────────────┐  ┌──────────────────┐
        │ Generate 6-Digit OTP│  │ Show Error Page: │
        │ Store in Database   │  │ "Not Registered" │
        │ (expires in 10 min) │  │                  │
        └─────────────────────┘  │ Show 5-Step      │
                     ↓           │ Workflow to Join │
        ┌─────────────────────┐  │                  │
        │  Send Email with OTP│  │ Options:         │
        │  (or log to console)│  │ - Join Team      │
        └─────────────────────┘  │ - Back to Home   │
                     ↓           └──────────────────┘
        ┌─────────────────────┐           ↓
        │ Redirect to:        │  ┌──────────────────┐
        │ /auth/verify-otp    │  │ If user clicks   │
        └─────────────────────┘  │ "Join Team Dose-T
                     ↓           │ → External link  │
        ┌─────────────────────┐  └──────────────────┘
        │ User enters 6-digit │
        │ OTP on verification │
        │ page                │
        └─────────────────────┘
                     ↓
        ┌─────────────────────┐
        │ Click "Verify OTP"  │
        └─────────────────────┘
                     ↓
        ┌─────────────────────┐
        │ verifyOTP() called  │
        │ Check database      │
        │ - Valid OTP?        │
        │ - Not expired?      │
        │ - Not already used? │
        └─────────────────────┘
                     ↓
                 Validation?
                ↙    ↓    ↘
            Valid  Wrong Expired
              ↓      ↓      ↓
              ✓      ✗      ✗
              ↓      ↓      ↓
        ┌──────┐  ┌────────────────┐
        │  ✓   │  │  Show Error:   │
        │ Load │  │ - Invalid OTP  │
        │Member│  │ - OTP Expired  │
        │ Info │  │                │
        └──────┘  │ Allow Resend   │
              ↓   └────────────────┘
        ┌──────────────┐
        │ Create       │
        │ Session Data:│
        │ - Email      │
        │ - Name       │
        │ - Member ID  │
        └──────────────┘
              ↓
        ┌──────────────┐
        │ Redirect to: │
        │ /dashboard   │
        └──────────────┘
              ↓
        ┌──────────────────────────────────────┐
        │    MEMBER DASHBOARD ACCESS           │
        │  ┌────────────────────────────────┐  │
        │  │ Home: Overview & Quick Stats   │  │
        │  │ - Latest messages from coach   │  │
        │  │ - Upcoming events              │  │
        │  │ - Featured videos              │  │
        │  └────────────────────────────────┘  │
        │  ┌────────────────────────────────┐  │
        │  │ Training Videos                │  │
        │  │ - Category filters             │  │
        │  │ - YouTube integration          │  │
        │  └────────────────────────────────┘  │
        │  ┌────────────────────────────────┐  │
        │  │ Coach Messages                 │  │
        │  │ - Latest updates               │  │
        │  │ - Training tips                │  │
        │  └────────────────────────────────┘  │
        │  ┌────────────────────────────────┐  │
        │  │ Events                         │  │
        │  │ - Browse events                │  │
        │  │ - Register                     │  │
        │  └────────────────────────────────┘  │
        │  ┌────────────────────────────────┐  │
        │  │ Leaderboard                    │  │
        │  │ - View rankings                │  │
        │  │ - By total distance            │  │
        │  └────────────────────────────────┘  │
        │  ┌────────────────────────────────┐  │
        │  │ Profile                        │  │
        │  │ - View account info            │  │
        │  │ - Log activities               │  │
        │  │ - See statistics               │  │
        │  └────────────────────────────────┘  │
        └──────────────────────────────────────┘
              ↓
        ┌──────────────┐
        │   User can   │
        │   - Browse   │
        │   - Learn    │
        │   - Compete  │
        │   - Connect  │
        └──────────────┘
              ↓
        ┌──────────────┐
        │   Logout     │
        │ Clear Session│
        │ Redirect Home│
        └──────────────┘
              ↓
           START OVER
```

## Database Flow

```
┌─────────────────────────────────────────────────────────────┐
│              SUPABASE DATABASE OPERATIONS                   │
└─────────────────────────────────────────────────────────────┘

1. EMAIL VERIFICATION
   ┌─────────────────────────────────────┐
   │ SELECT * FROM members               │
   │ WHERE email = 'user@email.com'      │
   └─────────────────────────────────────┘
         ↓ (If exists)
   ┌─────────────────────────────────────┐
   │ INSERT INTO otp_verifications       │
   │ (email, otp, expires_at, ...)       │
   └─────────────────────────────────────┘

2. OTP VERIFICATION
   ┌─────────────────────────────────────┐
   │ SELECT * FROM otp_verifications     │
   │ WHERE email = 'user@email.com'      │
   │ AND otp = '123456'                  │
   │ AND expires_at > NOW()              │
   │ AND is_verified = FALSE             │
   └─────────────────────────────────────┘
         ↓ (If found)
   ┌─────────────────────────────────────┐
   │ UPDATE otp_verifications            │
   │ SET is_verified = TRUE              │
   └─────────────────────────────────────┘
         ↓
   ┌─────────────────────────────────────┐
   │ SELECT * FROM members               │
   │ WHERE email = 'user@email.com'      │
   └─────────────────────────────────────┘
         ↓ (Get member info)
   CREATE SESSION

3. CLEANUP (Automated)
   ┌─────────────────────────────────────┐
   │ DELETE FROM otp_verifications       │
   │ WHERE expires_at < NOW()            │
   └─────────────────────────────────────┘
```

## Session Management

```
┌─────────────────────────────────────────────────────────────┐
│           BROWSER SESSION STORAGE (sessionStorage)          │
└─────────────────────────────────────────────────────────────┘

AFTER SUCCESSFUL OTP VERIFICATION:
┌─────────────────────────────────────┐
│ sessionStorage = {                  │
│   memberEmail: "user@email.com"    │
│   memberName: "John Athlete"        │
│   memberId: "uuid-1234-5678"       │
│ }                                   │
└─────────────────────────────────────┘
         ↓
   USED FOR:
   - Dashboard authentication check
   - Displaying user name
   - Activity logging
   - Personalization

AFTER LOGOUT:
┌─────────────────────────────────────┐
│ sessionStorage cleared              │
│ All member data removed             │
│ Redirect to home page               │
│ authEmail also cleared              │
└─────────────────────────────────────┘
```

## Page Route Map

```
/                                    Landing Page (Public)
├── Hero Section
├── About Team Dose-T
├── How It Works (5-step flow)
├── Coach Highlight
├── Programs
├── Events Preview
├── Merchandise
└── CTA (Email Entry)

/auth/verify-otp                     OTP Verification (Semi-Public)
├── OTP Input Field
├── Resend Button (with cooldown)
├── Error Messages
├── Change Email Link
└── Back to Home

/dashboard                           Member Dashboard (Protected)
├── Home Overview
├── Latest Messages
├── Upcoming Events
└── Featured Videos

/dashboard/videos                    Training Videos (Protected)
├── Filter by Category
└── YouTube Integration

/dashboard/messages                  Coach Messages (Protected)
└── Chronological Feed

/dashboard/events                    Events (Protected)
├── Upcoming Events
└── Registration Links

/dashboard/leaderboard               Leaderboard (Protected)
├── Rankings by Distance
└── Statistics

/dashboard/profile                   Member Profile (Protected)
├── Account Information
├── Activity Logging
├── Training Statistics
└── Logout Button
```

## Key Features Summary

```
✅ AUTHENTICATION
   • Email-based (no passwords)
   • OTP 6-digit code
   • 10-minute expiration
   • Secure verification
   • Resend capability (60-second cooldown)

✅ USER TYPES
   • Members (registered + verified)
   • Non-members (unregistered + guided)

✅ DASHBOARD FEATURES
   • Activity Logging
   • Video Library (categorized)
   • Coach Messages
   • Event Registration
   • Leaderboard (rankings)
   • Profile Management

✅ SECURITY
   • OTP-only authentication
   • Session-based (cleared on logout)
   • Server-side validation
   • Email verification
   • Expired OTP cleanup

✅ USER EXPERIENCE
   • Mobile-responsive design
   • Clear error messages
   • Visual workflow guide
   • Easy navigation
   • Professional branding
```

---

**Status**: ✅ COMPLETE AND READY TO USE

See IMPLEMENTATION_COMPLETE.md for next steps and email integration.
