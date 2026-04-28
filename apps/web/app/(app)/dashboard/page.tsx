import { currentUser } from '@clerk/nextjs/server'

export default async function DashboardPage() {
  const user = await currentUser()
  return (
    <section className="mx-auto max-w-5xl">
      <h1 className="font-display text-4xl font-bold">Welcome, {user?.firstName ?? 'there'}.</h1>
      <p className="mt-2 text-charcoal">Your wardrobe is waiting.</p>
    </section>
  )
}
