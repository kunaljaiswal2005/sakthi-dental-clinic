import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-950 to-slate-900">
      <div className="text-center px-4">
        <p className="font-display text-8xl font-bold text-blue-400/30 mb-4">404</p>
        <h1 className="font-display text-3xl font-bold text-white mb-3">Page Not Found</h1>
        <p className="text-blue-200/70 mb-8">The page you&apos;re looking for doesn&apos;t exist.</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-xl transition-all"
        >
          Go Home <ChevronRight size={16} />
        </Link>
      </div>
    </div>
  )
}
