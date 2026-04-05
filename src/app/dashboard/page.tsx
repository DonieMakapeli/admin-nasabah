import { PrismaClient } from "@prisma/client"
import { Users, UserCheck, UserX, Wrench, History, FileText, Activity } from "lucide-react"
import DashboardChart from "@/components/DashboardChart"
import Link from "next/link"

const prisma = new PrismaClient()

export default async function DashboardPage() {
  const totalNasabah = await prisma.nasabah.count()
  const totalValid = await prisma.nasabah.count({ where: { status_data: 'Valid' } })
  const totalRevisi = await prisma.nasabah.count({ where: { status_data: 'Revisi' } })
  const totalMaintenance = await prisma.maintenance_data.count()
  const totalPerubahan = await prisma.perubahan_data.count()
  
  const totalDokumenLengkap = await prisma.dokumen_administrasi.count({ where: { status_dokumen: 'Lengkap'} })
  const totalDokumenBelum = await prisma.dokumen_administrasi.count({ where: { status_dokumen: 'Belum Lengkap'} })

  const recentAktivitas = await prisma.log_aktivitas.findMany({
    take: 5,
    orderBy: { tanggal: 'desc' },
  })

  const stats = [
    { name: 'Total Nasabah', value: totalNasabah, icon: Users, color: 'bg-blue-600', link: '/dashboard/nasabah' },
    { name: 'Data Valid', value: totalValid, icon: UserCheck, color: 'bg-emerald-500', link: '/dashboard/validasi' },
    { name: 'Perlu Revisi', value: totalRevisi, icon: UserX, color: 'bg-red-500', link: '/dashboard/validasi' },
    { name: 'Maintenance', value: totalMaintenance, icon: Wrench, color: 'bg-amber-500', link: '/dashboard/maintenance' },
    { name: 'Perubahan (Off Name)', value: totalPerubahan, icon: History, color: 'bg-purple-500', link: '/dashboard/perubahan-data' },
    { name: 'Dok. Lengkap', value: totalDokumenLengkap, icon: FileText, color: 'bg-blue-400', link: '/dashboard/dokumen' },
    { name: 'Dok. Belum Lengkap', value: totalDokumenBelum, icon: FileText, color: 'bg-slate-400', link: '/dashboard/dokumen' },
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        {stats.map((stat, i) => (
          <Link href={stat.link} key={i} className="glass-panel p-5 hover:shadow-md transition-all group flex flex-col items-center text-center">
            <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 leading-none mb-1">{stat.value}</h3>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{stat.name}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-panel p-6 lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-800">Statistik Pertumbuhan Validasi Data</h3>
          </div>
          <div className="h-[300px]">
            <DashboardChart />
          </div>
        </div>

        <div className="glass-panel p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <Activity className="w-5 h-5 text-blue-600" /> Aktivitas Terbaru
            </h3>
            <Link href="/dashboard/log-aktivitas" className="text-xs font-semibold text-blue-600 hover:underline">
              Semua Log
            </Link>
          </div>
          <div className="space-y-4 flex-1">
            {recentAktivitas.length === 0 ? (
              <p className="text-sm text-slate-500 text-center mt-10">Belum ada aktivitas terekam.</p>
            ) : (
              recentAktivitas.map((log) => (
                <div key={log.id_log} className="flex gap-3 items-start border-b border-slate-100 pb-3 last:border-0">
                  <div className="w-2 h-2 mt-1.5 rounded-full bg-blue-500 shrink-0"></div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">{log.nama_aktivitas}</h4>
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">{log.deskripsi}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{log.admin} • {log.tanggal.toLocaleString('id-ID')}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
