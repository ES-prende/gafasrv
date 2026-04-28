'use client'

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h2 className="font-display text-3xl font-bold">Something went wrong</h2>
      <p className="mt-2 text-gray-medium">{error.message || 'Unknown error'}</p>
      <button
        onClick={reset}
        className="mt-6 rounded-full bg-teal px-6 py-3 text-white hover:opacity-90"
      >
        Try again
      </button>
    </main>
  )
}
