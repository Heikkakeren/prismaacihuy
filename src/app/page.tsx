import Link from 'next/link'
import { FiArrowRight, FiShield, FiUsers, FiActivity } from 'react-icons/fi'
import { RiRocketLine } from 'react-icons/ri'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-space-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-space-900 via-space-900 to-space-950"></div>
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-cosmic-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-nebula-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="inline-flex items-center justify-center p-4 bg-gradient-to-br from-cosmic-500 to-nebula-500 rounded-3xl mb-8">
              <RiRocketLine className="h-16 w-16 text-white" />
            </div>
            <h1 className="text-6xl font-bold text-white mb-6">
              Welcome to <span className="gradient-text">PrismaCihuy</span>
            </h1>
            <p className="text-xl text-space-300 mb-10 max-w-3xl mx-auto">
              Advanced space station management system powered by Next.js & Prisma. 
              Manage your astronaut crew, monitor station activities, and explore the cosmos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/login"
                className="btn-primary inline-flex items-center justify-center"
              >
                Launch Dashboard
                <FiArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="/auth/register"
                className="btn-secondary inline-flex items-center justify-center"
              >
                Join Mission
                <FiUsers className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Mission Control Features</h2>
          <p className="text-lg text-space-300">Everything you need to manage your space station</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="card-glass p-8">
            <div className="inline-flex p-3 bg-cosmic-500/10 rounded-xl mb-6">
              <FiUsers className="h-8 w-8 text-cosmic-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Multi-Role System</h3>
            <p className="text-space-300">
              Support for Admin, Commander, Pilot, and Cadet roles with granular permissions.
            </p>
          </div>

          <div className="card-glass p-8">
            <div className="inline-flex p-3 bg-nebula-500/10 rounded-xl mb-6">
              <FiActivity className="h-8 w-8 text-nebula-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Real-time Monitoring</h3>
            <p className="text-space-300">
              Track astronaut activities, system health, and mission status in real-time.
            </p>
          </div>

          <div className="card-glass p-8">
            <div className="inline-flex p-3 bg-green-500/10 rounded-xl mb-6">
              <FiShield className="h-8 w-8 text-green-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Secure Authentication</h3>
            <p className="text-space-300">
              JWT-based authentication with bcrypt password hashing for maximum security.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cosmic-500/5 to-nebula-500/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Launch?</h2>
          <p className="text-xl text-space-300 mb-10 max-w-2xl mx-auto">
            Join thousands of space station commanders who trust PrismaCihuy for their mission management.
          </p>
          <Link
            href="/auth/register"
            className="btn-primary inline-flex items-center justify-center text-lg px-8 py-4"
          >
            <RiRocketLine className="mr-3 h-6 w-6" />
            Start Your Mission Today
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-space-800/50 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <RiRocketLine className="h-6 w-6 text-cosmic-400" />
              <span className="text-xl font-bold gradient-text">PrismaCihuy</span>
            </div>
            <div className="text-space-400 text-sm">
              © {new Date().getFullYear()} PrismaCihuy Space Station. All systems operational.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}