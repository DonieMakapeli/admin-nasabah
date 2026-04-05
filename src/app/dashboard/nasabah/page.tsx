import { PrismaClient } from "@prisma/client"
import Link from "next/link"
import { Plus, Search, Edit, Trash2 } from "lucide-react"
import { deleteNasabah } from "@/actions/nasabah"

const prisma = new PrismaClient()

export default async function DataNasabahPage({
  searchParams,
}: {
  searchParams: { q: string }
}) {
  const query = searchParams.q || ""

  const nasabahData = await prisma.nasabah.findMany({
    where: query ? {
      OR: [
        { nama_lengkap: { contains: query } },
        { nik: { contains: query } },
        { kode_nasabah: { contains: query } },
      ]
    } : undefined,
    orderBy: { created_at: 'desc' },
  })

  // Export URL handled in /laporan
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Master Data Nasabah</h2>
          <p className="text-sm text-slate-500 mt-1">Kelola data nasabah, tambah, ubah, dan hapus data secara terpusat.</p>
        </div>
        <Link href="/dashboard/nasabah/add" className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" />
          <span>Tambah Data</span>
        </Link>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-white">
          <form className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              name="q"
              defaultValue={query}
              type="text" 
              placeholder="Cari nama, NIK, atau Kode Nasabah..."
              className="input-field pl-9"
            />
          </form>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                <th className="table-header">Kode Nasabah</th>
                <th className="table-header">Nama Lengkap</th>
                <th className="table-header">NIK</th>
                <th className="table-header">No. Telepon</th>
                <th className="table-header">Status</th>
                <th className="table-header text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {nasabahData.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">Tidak ada data ditemukan</td>
                </tr>
              ) : (
                nasabahData.map((nsb) => (
                  <tr key={nsb.id_nasabah} className="hover:bg-slate-50 transition-colors">
                    <td className="table-cell font-medium text-blue-600">{nsb.kode_nasabah}</td>
                    <td className="table-cell font-bold text-slate-800">{nsb.nama_lengkap}</td>
                    <td className="table-cell">{nsb.nik}</td>
                    <td className="table-cell">{nsb.nomor_telepon}</td>
                    <td className="table-cell">
                      <span className={`status-badge ${
                        nsb.status_data === 'Valid' ? 'status-valid' : 
                        nsb.status_data === 'Revisi' ? 'status-revisi' : 'status-pending'
                      }`}>
                        {nsb.status_data}
                      </span>
                    </td>
                    <td className="table-cell text-right space-x-2">
                      <Link href={`/dashboard/nasabah/${nsb.id_nasabah}/edit`} className="inline-flex p-1.5 text-slate-400 hover:text-amber-600 bg-slate-100 hover:bg-amber-50 rounded transition-colors" title="Edit Data & Off Name">
                        <Edit className="w-4 h-4" />
                      </Link>
                      <form action={deleteNasabah.bind(null, nsb.id_nasabah)} className="inline-block">
                        <button type="submit" className="inline-flex p-1.5 text-slate-400 hover:text-red-600 bg-slate-100 hover:bg-red-50 rounded transition-colors" title="Hapus Permanen">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </form>
                    </td>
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
