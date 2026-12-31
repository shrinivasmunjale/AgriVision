'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

export default function HeroActions() {
  const { user, loading } = useAuth()

  return (
    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
      {!loading && user ? (
        <Link
          href="/scan"
          className="inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 active:scale-[.98] bg-primary-400 text-white hover:bg-primary-500 shadow-lg shadow-primary-400/20 px-7 py-3.5 text-base"
        >
          Scan Your Tomato Leaf <ArrowRight className="w-5 h-5" />
        </Link>
      ) : (
        <Link
          href="/auth/register"
          className="inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 active:scale-[.98] bg-primary-400 text-white hover:bg-primary-500 shadow-lg shadow-primary-400/20 px-7 py-3.5 text-base"
        >
          Start Free Scan <ArrowRight className="w-5 h-5" />
        </Link>
      )}
      {!user && (
        <Link
          href="/diseases"
          className="inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 active:scale-[.98] bg-surface-card text-text-primary border border-border-subtle hover:border-primary-400/50 hover:text-primary-400 px-7 py-3.5 text-base"
        >
          Browse Disease Guides
        </Link>
      )}
    </div>
  )
}
