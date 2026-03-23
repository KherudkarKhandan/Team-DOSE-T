# Team Dose-T Platform - Authentication & Workflow

## Authentication Flow

The platform implements a secure email + OTP (One-Time Password) authentication system following this workflow:

### 1. User Entry Point (`/`)
- Users enter their email address on the landing page
- The system checks if the email is registered in the `members` table
- If found, OTP is generated and sent (currently logged to console, ready for email service integration)

### 2. OTP Verification (`/auth/verify-otp`)
- User receives a 6-digit OTP that expires in 10 minutes
- User enters the OTP to verify their identity
- OTP is validated against the `otp_verifications` table
- Resend functionality available with 60-second cooldown

### 3. Member Dashboard (`/dashboard`)
- Upon successful OTP verification, user is redirected to the dashboard
- Session data stored in sessionStorage:
  - `memberEmail`: User's email address
  - `memberName`: User's display name
  - `memberId`: User's ID in the system
- User can access all protected routes

### 4. Member Features
- **Home**: Dashboard overview with latest messages, events, and videos
- **Training Videos**: Browse videos filtered by category (Strength, Marathon, Triathlon)
- **Coach Messages**: Read updates and coaching insights
- **Events**: View upcoming training events and register
- **Leaderboard**: See community rankings by total training distance
- **Profile**: View account info, training statistics, and log activities

### 5. Logout
- Clears all session data from sessionStorage
- Redirects to home page

## Database Tables

### members
```
- id (UUID, primary key)
- name (text)
- email (text, unique)
- created_at (timestamp)
```

### otp_verifications
```
- id (UUID, primary key)
- email (text)
- otp (text)
- expires_at (timestamp)
- is_verified (boolean)
- created_at (timestamp)
```

### Other Tables
- `training_videos`: Video content with YouTube integration
- `coach_messages`: Coaching updates and insights
- `events`: Training events and meetups
- `activities`: User activity logs for leaderboard tracking

## Non-Member Workflow

If a user tries to log in with an unregistered email:
1. They see an "Email Not Found" message
2. Step-by-step instructions on how to join
3. Option to contact Team Dose-T for registration

## Security Considerations

- OTPs expire after 10 minutes
- Used OTPs are marked as verified and cannot be reused
- Session data stored in sessionStorage (browser memory only)
- Email validation on both client and server
- SQL queries use parameterized statements to prevent injection

## Integration Points for Email Service

To enable actual email delivery:
1. Integrate with email service (Resend, SendGrid, etc.)
2. Update `/app/actions/auth.ts` requestOTP function
3. Modify `/lib/otp-utils.ts` sendOTPEmail function

## Development Notes

- OTP currently logged to console for testing
- All data persisted in Supabase PostgreSQL
- Frontend built with Next.js 16, React 19, and shadcn/ui
- Responsive mobile-first design with Tailwind CSS
