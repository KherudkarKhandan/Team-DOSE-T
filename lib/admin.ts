'use server'

// Admin emails that have access to the admin panel
const ADMIN_EMAILS = [
  'prashantnraut@gmail.com',
  'soni.bochkare@gmail.com',
]

export function isAdminEmail(email: string): boolean {
  return ADMIN_EMAILS.includes(email.toLowerCase())
}

export async function checkAdminAccess(email: string | null | undefined): Promise<boolean> {
  if (!email) return false
  return isAdminEmail(email)
}
