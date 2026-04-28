import Link from 'next/link'

export default function LandingPage() {
  return (
    <section className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-6 text-center">
      <h1 className="font-display text-5xl font-bold text-black md:text-7xl">SILUETA</h1>
      <p className="mt-4 text-lg text-charcoal">Your Shape, Your Style.</p>
      <p className="mt-6 max-w-xl text-gray-medium">
        AI-powered virtual wardrobe. Scan once, try anything.
      </p>
      <div className="mt-10 flex gap-4">
        <Link
          href="/sign-up"
          className="rounded-full bg-teal px-6 py-3 text-white transition hover:opacity-90"
        >
          Get started
        </Link>
        <Link
          href="/sign-in"
          className="rounded-full border border-charcoal px-6 py-3 text-charcoal transition hover:bg-charcoal hover:text-white"
        >
          Sign in
        </Link>
      </div>
    </section>
  )
}
