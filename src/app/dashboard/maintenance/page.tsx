import { PrismaClient } from "@prisma/client"
import Link from "next/link"
import { Plus } from "lucide-react"

const prisma = new PrismaClient()

export default async function MaintenanceDataPage() {
  const maintenanceList = await prisma.maintenance_data.findMany({
    include: { nasabah: true },
    orderBy: { tanggal_maintenance: 'desc' }
  })

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Riwayat Maintenance Data</h2>
          <p className="text-sm text-slate-500 mt-1">Pencatatan rekam jejak admin dalam merapikan atau memperbaiki format basis data nasabah.</p>
        </div>
        <Link href="/dashboard/maintenance/add" className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> Catat Maintenance
        </Link>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                <th className="table-header">Tanggal Perbaikan</th>
                <th className="table-header">Nasabah Terdampak</th>
                <th className="table-header">Jenis Perbaikan</th>
                <th className="table-header">Deskripsi Detail</th>
                <th className="table-header">Petugas</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {maintenanceList.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">Belum ada riwayat maintenance sistem.</td>
                </tr>
              ) : (
                maintenanceList.map((item) => (
                  <tr key={item.id_maintenance} className="hover:bg-slate-50 transition-colors">
                    <td className="table-cell whitespace-nowrap text-slate-500">{item.tanggal_maintenance.toLocaleDateString('id-ID')}</td>
                    <td className="table-cell font-bold text-slate-800">
                      {item.nasabah.nama_lengkap} <br/>
                      <span className="font-normal text-xs text-slate-400">Kode: {item.nasabah.kode_nasabah}</span>
                    </td>
                    <td className="table-cell">
                      <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs font-medium border border-gray-200">
                        {item.jenis_perbaikan}
                      </span>
                    </td>
                    <td className="table-cell text-sm text-slate-600 max-w-sm">{item.deskripsi_perbaikan || '-'}</td>
                    <td className="table-cell text-sm font-medium text-slate-700">{item.petugas}</td>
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
