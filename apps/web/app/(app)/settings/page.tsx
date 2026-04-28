import { getCurrentDbUser } from '@/lib/auth/current-db-user'

export default async function SettingsPage() {
  const user = await getCurrentDbUser()
  return (
    <section className="mx-auto max-w-2xl">
      <h1 className="font-display text-3xl font-bold">Settings</h1>
      <dl className="mt-6 space-y-3 text-sm">
        <div className="flex justify-between border-b border-gray-medium/30 py-2">
          <dt className="text-gray-medium">Email</dt>
          <dd>{user?.email}</dd>
        </div>
        <div className="flex justify-between border-b border-gray-medium/30 py-2">
          <dt className="text-gray-medium">Language</dt>
          <dd>{user?.preferredLanguage}</dd>
        </div>
        <div className="flex justify-between border-b border-gray-medium/30 py-2">
          <dt className="text-gray-medium">Onboarding complete</dt>
          <dd>{user?.onboardingCompleted ? 'Yes' : 'No'}</dd>
        </div>
      </dl>
    </section>
  )
}
