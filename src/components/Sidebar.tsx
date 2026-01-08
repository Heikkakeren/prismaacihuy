'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  FiHome, 
  FiUsers, 
  FiBarChart2, 
  FiSettings, 
  FiActivity,
  FiPlusCircle,
  FiMonitor,
  FiChevronLeft,
  FiChevronRight
} from 'react-icons/fi'
import { RiRocket2Line } from 'react-icons/ri'

const menuItems = [
  { icon: <FiHome />, label: 'Dashboard', href: '/dashboard' },
  { icon: <FiUsers />, label: 'Astronauts', href: '/dashboard/astronauts' },
  { icon: <RiRocket2Line />, label: 'Missions', href: '/dashboard/missions' },
  { icon: <FiBarChart2 />, label: 'Analytics', href: '/dashboard/analytics' },
  { icon: <FiActivity />, label: 'Activity Log', href: '/dashboard/activity' },
  { icon: <FiPlusCircle />, label: 'Add Crew', href: '/dashboard/add-crew' },
  { icon: <FiMonitor />, label: 'System Monitor', href: '/dashboard/monitor' },
  { icon: <FiSettings />, label: 'Settings', href: '/dashboard/settings' },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside className={`${collapsed ? 'w-20' : 'w-64'} transition-all duration-300 h-screen sticky top-0`}>
      <div className="card-glass h-full flex flex-col border-r border-space-700/30">
        {/* Logo */}
        <div className="p-6 border-b border-space-700/30 flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-cosmic-500 to-nebula-500 flex items-center justify-center">
                <RiRocket2Line className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg gradient-text">Command Center</h1>
                <p className="text-xs text-space-400">PrismaCihuy Station</p>
              </div>
            </div>
          )}
          {collapsed && (
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-cosmic-500 to-nebula-500 flex items-center justify-center mx-auto">
              <RiRocket2Line className="h-6 w-6 text-white" />
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1 hover:bg-space-700/50 rounded"
          >
            {collapsed ? (
              <FiChevronRight className="h-5 w-5 text-space-400" />
            ) : (
              <FiChevronLeft className="h-5 w-5 text-space-400" />
            )}
          </button>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-space-700/30 transition-colors group"
            >
              <div className="text-lg text-space-300 group-hover:text-cosmic-400">
                {item.icon}
              </div>
              {!collapsed && (
                <span className="text-space-200 group-hover:text-white">
                  {item.label}
                </span>
              )}
            </Link>
          ))}
        </nav>

        {/* Station Status */}
        {!collapsed && (
          <div className="p-4 border-t border-space-700/30">
            <div className="bg-space-800/50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-space-400">Station Status</span>
                <div className="flex items-center space-x-1">
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-xs text-green-400">Operational</span>
                </div>
              </div>
              <div className="h-1 w-full bg-space-700 rounded-full overflow-hidden">
                <div className="h-full w-3/4 bg-gradient-to-r from-cosmic-500 to-nebula-500"></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}