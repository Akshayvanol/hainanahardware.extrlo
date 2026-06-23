'use client'

import Link from 'next/link'
import { AlertTriangle } from 'lucide-react'

export default function ProductDetailError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="text-center max-w-md mx-auto px-4">
        <AlertTriangle className="w-16 h-16 text-gold/50 mx-auto mb-6" />
        <h1 className="heading-2 mb-4">Product Not Available</h1>
        <p className="text-gray mb-8">
          We couldn&apos;t load this product. It may have been removed or there was a connection issue.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={reset} className="btn-primary">
            Try Again
          </button>
          <Link href="/products" className="btn-secondary">
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  )
}
