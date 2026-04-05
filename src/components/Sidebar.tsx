"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  Users, 
  CheckCircle, 
  Wrench, 
  History, 
  FileText,
  Activity,
  Printer,
  LogOut,
  Building2
} from 'lucide-react'
import { signOut } from 'next-auth/react'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Data Nasabah', href: '/dashboard/nasabah', icon: Users },
  { name: 'Validasi Data', href: '/dashboard/validasi', icon: CheckCircle },
  { name: 'Maintenance Data', href: '/dashboard/maintenance', icon: Wrench },
  { name: 'Perubahan Data', href: '/dashboard/perubahan-data', icon: History },
  { name: 'Dokumen', href: '/dashboard/dokumen', icon: FileText },
  { name: 'Laporan', href: '/dashboard/laporan', icon: Printer },
  { name: 'Log Aktivitas', href: '/dashboard/log-aktivitas', icon: Activity },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex flex-col w-64 bg-slate-900 text-slate-300 h-screen fixed inset-y-0 left-0 z-50">
      <div className="flex items-center justify-center h-20 bg-slate-950 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <Building2 className="text-white w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-white font-bold tracking-wide leading-tight">BRI UNIT</span>
            <span className="text-blue-400 text-xs font-medium">CIPANAS</span>
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto py-6 px-4 no-scrollbar">
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-3">
          Menu Utama
        </div>
        <nav className="space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`
                  group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200
                  ${isActive 
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
                `}
              >
                <item.icon
                  className={`flex-shrink-0 mr-3 h-5 w-5 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`}
                />
                {item.name}
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-slate-800">
        <button
          onClick={() => signOut({ callbackUrl: '/login' })}
          className="flex items-center w-full px-3 py-2.5 text-sm font-medium text-slate-400 rounded-lg hover:bg-red-500/10 hover:text-red-500 transition-all duration-200 group"
        >
          <LogOut className="flex-shrink-0 mr-3 h-5 w-5 text-slate-500 group-hover:text-red-500" />
          Keluar Sistem
        </button>
      </div>
    </div>
  )
}
