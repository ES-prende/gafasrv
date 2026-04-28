import { currentUser } from '@clerk/nextjs/server'

import { prisma } from '@/lib/db'
import { syncClerkUser } from '@/lib/auth/sync-user'

/**
 * Resolve the current Clerk user and ensure a matching row exists in our DB.
 * Returns null if no Clerk session.
 */
export async function getCurrentDbUser() {
  const clerk = await currentUser()
  if (!clerk) return null

  const existing = await prisma.user.findUnique({ where: { clerkId: clerk.id } })
  if (existing) return existing

  // Webhook may not have fired yet — defensively sync.
  const email =
    clerk.emailAddresses.find((e) => e.id === clerk.primaryEmailAddressId)?.emailAddress ??
    clerk.emailAddresses[0]?.emailAddress
  if (!email) return null

  return syncClerkUser({
    clerkId: clerk.id,
    email,
    firstName: clerk.firstName,
    lastName: clerk.lastName,
  })
}
