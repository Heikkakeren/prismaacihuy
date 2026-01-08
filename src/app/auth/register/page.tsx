'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { FiMail, FiLock, FiUser, FiHash } from 'react-icons/fi'
import { RiRocket2Line } from 'react-icons/ri'

export default function RegisterPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    callSign: '',
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setSuccess('Registration successful! Redirecting to login...')
        setTimeout(() => {
          router.push('/auth/login')
        }, 2000)
      } else {
        setError(data.error || 'Registration failed')
      }
    } catch (err) {
      setError('Network error. Please try again.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-space-900">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cosmic-500/5 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-nebula-500/5 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative w-full max-w-2xl">
        <div className="card-glass p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left Side - Info */}
            <div className="space-y-8">
              <div>
                <div className="inline-flex items-center justify-center p-3 bg-gradient-to-br from-cosmic-500 to-nebula-500 rounded-2xl mb-4">
                  <RiRocket2Line className="h-12 w-12 text-white" />
                </div>
                <h1 className="text-3xl font-bold gradient-text">Join the Mission</h1>
                <p className="text-space-300 mt-3">
                  Register as a new astronaut for the PrismaCihuy Space Station. Be part of the future of space exploration.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-space-800/30 rounded-lg">
                  <div className="h-8 w-8 rounded-full bg-cosmic-500/20 flex items-center justify-center">
                    <span className="text-cosmic-400 text-sm">01</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-space-100">Multi-Role System</h4>
                    <p className="text-sm text-space-400">Choose from Admin, Pilot, Commander, or Cadet</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 bg-space-800/30 rounded-lg">
                  <div className="h-8 w-8 rounded-full bg-nebula-500/20 flex items-center justify-center">
                    <span className="text-nebula-400 text-sm">02</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-space-100">Real-time Monitoring</h4>
                    <p className="text-sm text-space-400">Track station activities and crew status</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-space-300 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiUser className="h-5 w-5 text-space-500" />
                    </div>
                    <input
                      type="text"
                      required
                      className="input-field pl-10"
                      placeholder="Commander Shepard"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-space-300 mb-2">
                    Call Sign
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiHash className="h-5 w-5 text-space-500" />
                    </div>
                    <input
                      type="text"
                      className="input-field pl-10"
                      placeholder="NOVA-7"
                      value={formData.callSign}
                      onChange={(e) => setFormData({ ...formData, callSign: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-space-300 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiMail className="h-5 w-5 text-space-500" />
                    </div>
                    <input
                      type="email"
                      required
                      className="input-field pl-10"
                      placeholder="commander@space.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-space-300 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiLock className="h-5 w-5 text-space-500" />
                    </div>
                    <input
                      type="password"
                      required
                      className="input-field pl-10"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    />
                  </div>
                </div>

                {error && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                    <p className="text-red-400 text-sm">{error}</p>
                  </div>
                )}

                {success && (
                  <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <p className="text-green-400 text-sm">{success}</p>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-primary w-full"
                >
                  Register Astronaut
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-space-400">
                  Already have an account?{' '}
                  <Link href="/auth/login" className="text-cosmic-400 hover:text-cosmic-300 font-medium">
                    Login to Station
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}