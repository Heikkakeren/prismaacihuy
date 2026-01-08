'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { FiLogOut, FiUser, FiSettings, FiBell } from 'react-icons/fi'
import { RiRocketLine } from 'react-icons/ri'

export default function Navbar() {
  const router = useRouter()
  const [user, setUser] = useState<{ name: string; role: string } | null>(null)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const handleLogout = async () => {
    await fetch('/api/auth/logout')
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/auth/login')
  }

  return (
    <nav className="sticky top-0 z-50 card-glass border-b border-space-700/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <RiRocketLine className="h-8 w-8 text-cosmic-400 animate-pulse-glow" />
            <span className="ml-3 text-xl font-bold gradient-text">
              Prisma<span className="text-nebula-400">Cihuy</span>
            </span>
            <div className="ml-4 px-3 py-1 bg-space-800 rounded-full text-xs font-medium border border-space-700">
              Space Station v1.0
            </div>
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2 px-4 py-2 bg-space-800/50 rounded-full">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-cosmic-500 to-nebula-500 flex items-center justify-center">
                <FiUser className="h-4 w-4 text-white" />
              </div>
              <div className="text-sm">
                <p className="font-medium">{user?.name || 'Astronaut'}</p>
                <p className="text-space-400 text-xs">{user?.role || 'User'}</p>
              </div>
            </div>

            <button className="p-2 hover:bg-space-700/50 rounded-lg transition-colors">
              <FiBell className="h-5 w-5 text-space-300" />
            </button>

            <button className="p-2 hover:bg-space-700/50 rounded-lg transition-colors">
              <FiSettings className="h-5 w-5 text-space-300" />
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center px-4 py-2 bg-space-800 hover:bg-space-700 rounded-lg transition-colors border border-space-700"
            >
              <FiLogOut className="h-4 w-4 mr-2" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}