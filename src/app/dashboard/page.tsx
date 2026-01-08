'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Sidebar from '@/components/Sidebar'
import { 
  FiUsers, 
  FiActivity, 
  FiAlertCircle, 
  FiCheckCircle,
  FiTrendingUp,
  FiPocket  // GANTI: FiRocket -> FiPocket
} from 'react-icons/fi'
import { RiRocket2Line, RiSettings4Line } from 'react-icons/ri'

interface DashboardStats {
  totalAstronauts: number
  activeMissions: number
  systemHealth: number
  recentActivities: any[]
}

export default function DashboardPage() {
  const router = useRouter()
  const [stats, setStats] = useState<DashboardStats>({
    totalAstronauts: 0,
    activeMissions: 0,
    systemHealth: 100,
    recentActivities: []
  })
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    
    if (!token) {
      router.push('/auth/login')
      return
    }

    if (userData) {
      setUser(JSON.parse(userData))
    }

    // Fetch dashboard data
    fetchDashboardData()
  }, [router])

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/users', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        setStats({
          totalAstronauts: data.length,
          activeMissions: Math.floor(Math.random() * 10),
          systemHealth: 96,
          recentActivities: data.slice(0, 5)
        })
      }
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
    }
  }

  const StatCard = ({ title, value, icon, color }: any) => (
    <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700/50 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm">{title}</p>
          <p className="text-3xl font-bold mt-2 text-white">
            {value}
          </p>
        </div>
        <div className={`p-3 rounded-xl ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  )

  const ActivityItem = ({ activity }: any) => (
    <div className="flex items-center justify-between p-4 hover:bg-gray-800/30 rounded-lg transition-colors">
      <div className="flex items-center space-x-3">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
          <FiActivity className="h-5 w-5 text-blue-400" />
        </div>
        <div>
          <p className="font-medium text-white">{activity.name || 'Astronaut'}</p>
          <p className="text-sm text-gray-400">{activity.email}</p>
        </div>
      </div>
      <div className="px-3 py-1 bg-gray-800 rounded-full text-xs font-medium">
        {activity.role || 'USER'}
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white">
              Welcome back, <span className="text-blue-400">
                {user?.name || 'Commander'}
              </span>
            </h1>
            <p className="text-gray-400 mt-2">
              PrismaCihuy Station Control Panel • Last updated: Just now
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Total Astronauts"
              value={stats.totalAstronauts}
              icon={<FiUsers className="h-6 w-6 text-blue-400" />}
              color="bg-blue-500/10"
            />
            <StatCard
              title="Active Missions"
              value={stats.activeMissions}
              icon={<RiRocket2Line className="h-6 w-6 text-purple-400" />}
              color="bg-purple-500/10"
            />
            <StatCard
              title="System Health"
              value={`${stats.systemHealth}%`}
              icon={<FiTrendingUp className="h-6 w-6 text-green-400" />}
              color="bg-green-500/10"
            />
            <StatCard
              title="Critical Alerts"
              value="0"
              icon={<FiAlertCircle className="h-6 w-6 text-red-400" />}
              color="bg-red-500/10"
            />
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700/50 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Recent Astronaut Activity</h2>
                <button className="text-sm text-blue-400 hover:text-blue-300 font-medium">
                  View All
                </button>
              </div>
              
              <div className="space-y-3">
                {stats.recentActivities.map((activity, index) => (
                  <ActivityItem key={index} activity={activity} />
                ))}
              </div>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700/50 shadow-lg">
              <h2 className="text-xl font-bold text-white mb-6">Quick Actions</h2>
              
              <div className="space-y-4">
                <button className="w-full flex items-center justify-between p-4 bg-gray-900/50 hover:bg-gray-800/50 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-500/20 rounded-lg">
                      <FiUsers className="h-5 w-5 text-blue-400" />
                    </div>
                    <span className="font-medium">Add New Astronaut</span>
                  </div>
                  <span className="text-xs text-gray-400">+</span>
                </button>

                <button className="w-full flex items-center justify-between p-4 bg-gray-900/50 hover:bg-gray-800/50 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-purple-500/20 rounded-lg">
                      <FiPocket className="h-5 w-5 text-purple-400" />
                    </div>
                    <span className="font-medium">Launch Mission</span>
                  </div>
                  <span className="text-xs text-gray-400">→</span>
                </button>

                <button className="w-full flex items-center justify-between p-4 bg-gray-900/50 hover:bg-gray-800/50 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-green-500/20 rounded-lg">
                      <FiCheckCircle className="h-5 w-5 text-green-400" />
                    </div>
                    <span className="font-medium">System Check</span>
                  </div>
                  <span className="text-xs text-gray-400">✓</span>
                </button>

                <button className="w-full flex items-center justify-between p-4 bg-gray-900/50 hover:bg-gray-800/50 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-yellow-500/20 rounded-lg">
                      <RiSettings4Line className="h-5 w-5 text-yellow-400" />
                    </div>
                    <span className="font-medium">Station Settings</span>
                  </div>
                  <span className="text-xs text-gray-400">⚙</span>
                </button>
              </div>

              {/* System Status */}
              <div className="mt-8 pt-6 border-t border-gray-700/30">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-300">Station Status</span>
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-green-400 text-sm">All Systems Go</span>
                  </div>
                </div>
                <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-green-500 to-blue-500 transition-all duration-500"
                    style={{ width: `${stats.systemHealth}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}