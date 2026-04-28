import { auth } from '@clerk/nextjs/server'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { SignOutButton } from '@clerk/nextjs'

import { getCurrentDbUser } from '@/lib/auth/current-db-user'

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { userId } = await auth()
  if (!userId) redirect('/sign-in')

  const dbUser = await getCurrentDbUser()
  if (!dbUser) redirect('/sign-in')

  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between border-b border-gray-medium/30 px-6 py-4">
        <Link href="/dashboard" className="font-display text-xl font-bold">
          SILUETA
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/wardrobe" className="hover:text-teal">
            Wardrobe
          </Link>
          <Link href="/try-on" className="hover:text-teal">
            Try-on
          </Link>
          <Link href="/recommendations" className="hover:text-teal">
            Recommendations
          </Link>
          <Link href="/settings" className="hover:text-teal">
            Settings
          </Link>
          <SignOutButton>
            <button className="text-charcoal hover:text-teal">Sign out</button>
          </SignOutButton>
        </nav>
      </header>
      <main className="px-6 py-10">{children}</main>
    </div>
  )
}
