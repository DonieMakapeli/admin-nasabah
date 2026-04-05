import { PrismaClient } from "@prisma/client"
import { Activity } from "lucide-react"

const prisma = new PrismaClient()

export default async function LogAktivitasPage() {
  const logList = await prisma.log_aktivitas.findMany({
    orderBy: { tanggal: 'desc' },
    take: 100 // limit to last 100 for performance on UI
  })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Activity className="w-6 h-6 text-blue-600"/> Log Aktivitas Sistem
        </h2>
        <p className="text-sm text-slate-500 mt-1">Audit Trail seluruh aksi administratif yang dilakukan oleh pengguna pada platform.</p>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                <th className="table-header">Waktu Eksekusi</th>
                <th className="table-header">Administrator</th>
                <th className="table-header">Modul Aktivitas</th>
                <th className="table-header">Deskripsi Rekam Jejak</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {logList.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-slate-500">Sistem belum merekam kegiatan apapun.</td>
                </tr>
              ) : (
                logList.map((item) => (
                  <tr key={item.id_log} className="hover:bg-slate-50 transition-colors">
                    <td className="table-cell whitespace-nowrap text-slate-500 tabular-nums">
                        {item.tanggal.toLocaleDateString('id-ID')} <br/>
                        <span className="text-xs">{item.tanggal.toLocaleTimeString('id-ID')}</span>
                    </td>
                    <td className="table-cell font-bold text-slate-700">{item.admin}</td>
                    <td className="table-cell">
                      <span className="font-medium text-blue-700 bg-blue-50 px-2.5 py-1 rounded text-xs border border-blue-100">
                        {item.nama_aktivitas}
                      </span>
                    </td>
                    <td className="table-cell text-sm text-slate-600">{item.deskripsi}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
