import { prisma } from '@/lib/db'

interface SyncUserInput {
  clerkId: string
  email: string
  firstName?: string | null
  lastName?: string | null
}

/**
 * Idempotent upsert of a Clerk user into our Supabase `users` table.
 * Called from the Clerk webhook (user.created / user.updated) and as a
 * defensive safety net from server components when a session exists but
 * the row is missing (eg. webhook delivery delay).
 */
export async function syncClerkUser(input: SyncUserInput) {
  return prisma.user.upsert({
    where: { clerkId: input.clerkId },
    create: {
      clerkId: input.clerkId,
      email: input.email,
      firstName: input.firstName ?? null,
      lastName: input.lastName ?? null,
    },
    update: {
      email: input.email,
      firstName: input.firstName ?? null,
      lastName: input.lastName ?? null,
    },
  })
}

export async function deleteClerkUser(clerkId: string) {
  await prisma.user.deleteMany({ where: { clerkId } })
}
