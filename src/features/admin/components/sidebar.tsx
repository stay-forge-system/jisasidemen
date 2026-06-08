'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'
import { LayoutDashboard, Hotel, ClipboardList, Utensils, UserRoundCog, MonitorCheck, History, FileChartColumn } from 'lucide-react'

type Props = {
  user: {
    name?: string | null
    email?: string | null
    role?: string
  }
}

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/rooms', label: 'Room Management', icon: Hotel },
  { href: '/admin/orders', label: 'Orders', icon: ClipboardList },
  { href: '/admin/menu', label: 'Menu', icon: Utensils },
  { href: '/admin/users', label: 'Users', icon: UserRoundCog  },
  { href: '/admin/login-activity', label: 'Login Activity', icon: MonitorCheck },
  { href: '/admin/history', label: 'Order History', icon: History },
  { href: '/admin/report', label: 'Sales Report', icon: FileChartColumn },
]

export default function Sidebar({ user }: Props) {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={`${
        collapsed ? 'w-16' : 'w-64'
      } bg-[#161616] border-r border-white/10 flex flex-col transition-all duration-300`}
    >
      {/* Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        {!collapsed && (
          <div>
            <p className="text-lg font-bold tracking-widest text-white">
              ✦ JISA
            </p>
            <p className="text-xs tracking-widest text-gray-400">SIDEMEN</p>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-gray-400 hover:text-white transition-colors p-1"
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>

     {/* Nav Items */}
<nav className="flex-1 py-4 overflow-y-auto">
  {navItems.map((item) => {
    const isActive = pathname === item.href
    const Icon = item.icon

    return (
      <Link
        key={item.href}
        href={item.href}
        className={`flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
          isActive
            ? 'bg-white/10 text-white border-r-2 border-white'
            : 'text-gray-400 hover:bg-white/5 hover:text-white'
        }`}
      >
        <Icon size={20} className="shrink-0" />
        {!collapsed && <span>{item.label}</span>}
      </Link>
    )
  })}
</nav>

      {/* User Info & Logout */}
      <div className="p-4 border-t border-white/10">
        {!collapsed && (
          <div className="mb-3">
            <p className="text-sm font-medium text-white truncate">
              {user?.name}
            </p>
            <p className="text-xs text-gray-400 truncate">{user?.email}</p>
            <span className="inline-block mt-1 text-xs bg-white/10 text-gray-300 px-2 py-0.5 rounded-full capitalize">
              {(user as any)?.role}
            </span>
          </div>
        )}
        <button
          onClick={() => signOut({ callbackUrl: '/admin/login' })}
          className={`w-full flex items-center gap-2 text-sm text-red-400 hover:text-red-300 transition-colors ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <span>🚪</span>
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  )
}