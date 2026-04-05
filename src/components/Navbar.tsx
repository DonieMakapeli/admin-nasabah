"use client"

import { useSession } from "next-auth/react"
import { Bell, Search, UserCircle } from "lucide-react"
import { usePathname, useRouter } from "next/navigation"

export default function Navbar() {
  const { data: session } = useSession()
  const pathname = usePathname()
  const router = useRouter()
  
  // Create a readable title from pathname
  const getPageTitle = () => {
    if (pathname === '/dashboard') return 'Dashboard Utama'
    if (pathname.includes('/nasabah')) return 'Master Data Nasabah'
    if (pathname.includes('/validasi')) return 'Antrean Validasi Data'
    if (pathname.includes('/maintenance')) return 'Riwayat Maintenance'
    if (pathname.includes('/perubahan-data')) return 'Riwayat Perubahan Data (Off Name)'
    if (pathname.includes('/dokumen')) return 'Dokumen Administrasi'
    if (pathname.includes('/laporan')) return 'Pusat Laporan'
    if (pathname.includes('/log-aktivitas')) return 'Log Aktivitas Sistem'
    return 'Dashboard'
  }

  const handleGlobalSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const query = new FormData(e.currentTarget).get('q') as string
    if (query.trim()) {
      router.push(`/dashboard/nasabah?q=${encodeURIComponent(query)}`)
    }
  }

  return (
    <div className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40 flex items-center justify-between px-8 shadow-sm">
      <div className="flex flex-col">
        <h2 className="text-xl font-bold text-slate-800 tracking-tight">{getPageTitle()}</h2>
        <p className="text-xs text-slate-500 font-medium">Sistem Informasi Administrasi BRI Unit Cipanas</p>
      </div>
      
      <div className="flex items-center gap-6">
        <form onSubmit={handleGlobalSearch} className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input 
            name="q"
            type="text" 
            placeholder="Cari NIK / Kode NSB..." 
            className="pl-9 pr-4 py-2 bg-slate-100 border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 w-64 transition-all focus:bg-white"
          />
        </form>

        <div className="flex items-center gap-4">
          <button className="relative p-2 text-slate-400 hover:text-blue-600 transition-colors">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
          </button>
          
          <div className="h-8 w-px bg-slate-200"></div>
          
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-end">
              <span className="text-sm font-bold text-slate-700 leading-none">{session?.user?.name || 'Administrator'}</span>
              <span className="text-xs text-blue-600 font-medium mt-1">Admin Pusat</span>
            </div>
            <UserCircle className="h-9 w-9 text-slate-300" />
          </div>
        </div>
      </div>
    </div>
  )
}
