'use client'

import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'

export default function CtaActions() {
  const { user } = useAuth()

  return (
    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
      <Link
        href={user ? '/scan' : '/auth/register'}
        className="inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 active:scale-[.98] bg-white text-primary hover:bg-white/90 px-7 py-3.5 text-base"
      >
        {user ? 'Open Leaf Detector' : 'Get Started Free'}
      </Link>
      {!user && (
        <Link
          href="/auth/login"
          className="inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 active:scale-[.98] text-white hover:bg-white/10 px-7 py-3.5 text-base"
        >
          Sign in
        </Link>
      )}
    </div>
  )
}
