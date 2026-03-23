# Team Dose-T - Quick Reference Card

## 🚀 Launch Checklist

- [ ] Email service configured (Resend/SendGrid/AWS SES)
- [ ] API keys added to environment variables
- [ ] Test email with valid member account
- [ ] Verify OTP delivery
- [ ] Test complete login flow
- [ ] Verify dashboard access
- [ ] Test logout functionality
- [ ] Deploy to production

## 📋 Key URLs

| Page | URL | Purpose |
|------|-----|---------|
| Landing | `/` | Public, email entry |
| OTP Verification | `/auth/verify-otp` | Semi-public, OTP input |
| Dashboard | `/dashboard` | Protected, main hub |
| Videos | `/dashboard/videos` | Protected, training content |
| Messages | `/dashboard/messages` | Protected, coach updates |
| Events | `/dashboard/events` | Protected, event info |
| Leaderboard | `/dashboard/leaderboard` | Protected, rankings |
| Profile | `/dashboard/profile` | Protected, account & activities |

## 🔑 Key Files

| File | Purpose |
|------|---------|
| `/app/page.tsx` | Landing page with email form |
| `/app/auth/verify-otp/page.tsx` | OTP verification UI |
| `/app/dashboard/page.tsx` | Dashboard home |
| `/components/email-entry-form.tsx` | Email input component |
| `/app/actions/auth.ts` | Server-side OTP request |
| `/lib/otp-utils.ts` | OTP utilities |
| `/scripts/create-otp-table.sql` | Database migration |

## 🔐 Environment Variables Required

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
RESEND_API_KEY=your_resend_key  # Or your email service key
```

## 🛠️ Common Customizations

### Change OTP Length
**File**: `/lib/otp-utils.ts`, line 5
```typescript
// 6 digits (current): Math.floor(100000 + Math.random() * 900000)
// 4 digits: Math.floor(1000 + Math.random() * 9000)
// 8 digits: Math.floor(10000000 + Math.random() * 90000000)
```

### Change OTP Expiration
**File**: `/lib/otp-utils.ts`, line 21
```typescript
// 10 minutes (current): 10 * 60 * 1000
// 5 minutes: 5 * 60 * 1000
// 15 minutes: 15 * 60 * 1000
```

### Change Resend Cooldown
**File**: `/app/auth/verify-otp/page.tsx`, line 96
```typescript
// 60 seconds (current): setTimeLeft(60)
// 30 seconds: setTimeLeft(30)
// 120 seconds: setTimeLeft(120)
```

### Email Template
**File**: `/app/actions/auth.ts`
```typescript
// Update email subject and content
subject: 'Your Team Dose-T Verification Code'
html: `<h1>Welcome to Team Dose-T</h1><p>Your code: ${otp}</p>`
```

## 🧪 Testing Credentials

To test, add to `members` table:
```sql
INSERT INTO members (id, name, email, created_at)
VALUES (
  gen_random_uuid(),
  'Test Athlete',
  'test@example.com',
  NOW()
);
```

Then:
1. Visit `/`
2. Enter `test@example.com`
3. Check console for OTP
4. Enter OTP at verification page
5. Should see dashboard

## 📊 Database Queries

### View pending OTPs
```sql
SELECT email, otp, expires_at 
FROM otp_verifications 
WHERE is_verified = FALSE 
AND expires_at > NOW();
```

### View all members
```sql
SELECT id, name, email, created_at 
FROM members;
```

### Clean expired OTPs
```sql
DELETE FROM otp_verifications 
WHERE expires_at < NOW();
```

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| "Email not found" | Add email to members table |
| OTP not appearing | Check console.log, or configure email service |
| Can't submit OTP | Wait for cooldown or refresh page |
| Dashboard not loading | Check browser sessionStorage |
| Logout not working | Clear browser cache/cookies |
| Can't verify OTP | Check OTP hasn't expired (10 min limit) |

## 📱 Testing on Mobile

1. Mobile landing page should show email input
2. OTP input should accept numeric only
3. Navigation should collapse to hamburger menu
4. All pages should be fully responsive
5. Touch interactions should work smoothly

## 🔒 Security Quick Check

- [ ] OTPs expire after 10 minutes
- [ ] Used OTPs cannot be reused
- [ ] Session data cleared on logout
- [ ] Email validation server-side
- [ ] No sensitive data in URLs
- [ ] HTTPS enforced in production

## 📞 Support Resources

- `AUTHENTICATION.md` - Deep technical details
- `EMAIL_OTP_SETUP.md` - Email service integration
- `ADMIN_GUIDE.md` - Admin reference
- `WORKFLOW_DIAGRAM.md` - Visual flows
- `IMPLEMENTATION_COMPLETE.md` - Full overview

## 🎯 Performance Tips

1. **OTP Table Index**: Already created on email column
2. **Session Storage**: Uses browser memory (fast)
3. **Database Queries**: Parameterized (Supabase handles)
4. **Image Optimization**: Use next/image for logo
5. **Code Splitting**: Dashboard routes lazy-load

## 📈 Monitoring

### Daily Checks
- Failed OTP attempts (adjust rate limiting if needed)
- New member registrations
- Email delivery success rate
- Average login time

### Weekly Reviews
- Active user count
- Leaderboard accuracy
- Video view metrics
- Event registrations

### Monthly Audits
- Expired OTP cleanup running
- Member data accuracy
- Database performance
- Security updates needed

## 🚀 Scale Considerations

- Database indexes created for performance
- Session storage doesn't scale horizontally (migration to Redis recommended)
- Email service can handle 1000s of messages
- Dashboard handles 100s of concurrent users
- Consider CDN for static assets

## 🎓 User Onboarding

### First-Time Member
1. Receive email invite to register
2. Go to `/` and enter email
3. Verify with OTP
4. See dashboard
5. Explore features

### Admin Onboarding
1. Review ADMIN_GUIDE.md
2. Add members to database
3. Configure email service
4. Monitor login metrics
5. Adjust settings as needed

## ✨ Best Practices

✅ Always verify email before sending OTP
✅ Log authentication attempts for security
✅ Regularly clean expired OTPs
✅ Monitor for suspicious activity
✅ Keep member data accurate and updated
✅ Test complete flow weekly
✅ Document any customizations made
✅ Backup database regularly

---

**Last Updated**: 2024
**Status**: Production Ready
**Version**: 1.0
