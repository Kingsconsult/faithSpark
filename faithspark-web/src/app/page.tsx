import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-2xl text-center space-y-8">
        {/* Logo */}
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-primary-500 rounded-2xl flex items-center justify-center">
            <span className="text-4xl">✝️</span>
          </div>
        </div>

        {/* Hero Text */}
        <div className="space-y-4">
          <h1 className="font-display text-5xl font-bold text-neutral-900">
            Welcome to FaithSpark
          </h1>
          <p className="text-xl text-neutral-600">
            Connect with Christian youth based on shared faith, values, and interests
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex gap-4 justify-center">
          <Link
            href="/register"
            className="px-8 py-3 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-colors"
          >
            Get Started
          </Link>
          <Link
            href="/login"
            className="px-8 py-3 bg-white border-2 border-primary-500 text-primary-600 rounded-xl font-semibold hover:bg-primary-50 transition-colors"
          >
            Sign In
          </Link>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="p-6 bg-white rounded-lg shadow-soft">
            <div className="text-3xl mb-3">💫</div>
            <h3 className="font-semibold text-lg mb-2">Intentional Connections</h3>
            <p className="text-neutral-600 text-sm">
              Match with people who share your faith and values
            </p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-soft">
            <div className="text-3xl mb-3">🙏</div>
            <h3 className="font-semibold text-lg mb-2">Faith-Centered</h3>
            <p className="text-neutral-600 text-sm">
              Build relationships rooted in Christian principles
            </p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-soft">
            <div className="text-3xl mb-3">🛡️</div>
            <h3 className="font-semibold text-lg mb-2">Safe & Secure</h3>
            <p className="text-neutral-600 text-sm">
              Verified profiles and community-focused features
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
