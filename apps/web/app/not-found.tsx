import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h2 className="font-display text-3xl font-bold">404 — not found</h2>
      <Link href="/" className="mt-6 text-teal underline">
        Go home
      </Link>
    </main>
  )
}
