import Link from 'next/link'
import { redirect } from 'next/navigation'

import { getCurrentDbUser } from '@/lib/auth/current-db-user'

export default async function DashboardPage() {
  const user = await getCurrentDbUser()
  if (!user) redirect('/sign-in')

  if (!user.onboardingCompleted) {
    redirect('/onboarding/body-scan')
  }

  return (
    <section className="mx-auto max-w-5xl">
      <h1 className="font-display text-4xl font-bold">
        Welcome, {user.firstName ?? 'there'}.
      </h1>
      <p className="mt-2 text-charcoal">Your wardrobe is waiting.</p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <Link
          href="/wardrobe"
          className="rounded-2xl border border-gray-medium/30 p-6 hover:border-teal"
        >
          <h2 className="font-display text-xl">Wardrobe</h2>
          <p className="mt-1 text-sm text-gray-medium">Browse and manage your items.</p>
        </Link>
        <Link
          href="/try-on"
          className="rounded-2xl border border-gray-medium/30 p-6 hover:border-teal"
        >
          <h2 className="font-display text-xl">Try-on</h2>
          <p className="mt-1 text-sm text-gray-medium">See outfits on your 3D avatar.</p>
        </Link>
        <Link
          href="/recommendations"
          className="rounded-2xl border border-gray-medium/30 p-6 hover:border-teal"
        >
          <h2 className="font-display text-xl">Recommendations</h2>
          <p className="mt-1 text-sm text-gray-medium">AI-curated outfits for you.</p>
        </Link>
      </div>
    </section>
  )
}
