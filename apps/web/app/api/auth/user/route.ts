import { NextResponse } from 'next/server'

import { getCurrentDbUser } from '@/lib/auth/current-db-user'

export async function GET() {
  const user = await getCurrentDbUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  return NextResponse.json({
    id: user.id,
    clerkId: user.clerkId,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    preferredLanguage: user.preferredLanguage,
    onboardingCompleted: user.onboardingCompleted,
    bodyScanCompleted: user.bodyScanCompleted,
  })
}
