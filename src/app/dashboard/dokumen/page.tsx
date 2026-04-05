import { PrismaClient } from "@prisma/client"
import Link from "next/link"
import { Plus } from "lucide-react"

const prisma = new PrismaClient()

export default async function DokumenAdministrasiPage() {
  const dokumenList = await prisma.dokumen_administrasi.findMany({
    include: { nasabah: true },
    orderBy: { tanggal_input: 'desc' }
  })

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Pengelolaan Dokumen Administrasi</h2>
          <p className="text-sm text-slate-500 mt-1">Pemantauan kelengkapan arsip pendukung fisik milik Nasabah (Fotokopi KK, KTP, dll).</p>
        </div>
        <Link href="/dashboard/dokumen/add" className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> Entry Dok. Baru
        </Link>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                <th className="table-header">Tanggal Pemberkasan</th>
                <th className="table-header">Data Nasabah</th>
                <th className="table-header">Kategori Berkas</th>
                <th className="table-header">Status Kelengkapan</th>
                <th className="table-header">Keterangan</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {dokumenList.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">Tidak ada data arsip dokumen.</td>
                </tr>
              ) : (
                dokumenList.map((item) => (
                  <tr key={item.id_dokumen} className="hover:bg-slate-50 transition-colors">
                    <td className="table-cell whitespace-nowrap text-slate-500">{item.tanggal_input.toLocaleDateString('id-ID')}</td>
                    <td className="table-cell">
                        <div className="font-bold text-slate-800">{item.nasabah.nama_lengkap}</div>
                        <div className="text-xs text-slate-500 font-medium">KODE: {item.nasabah.kode_nasabah}</div>
                    </td>
                    <td className="table-cell">
                      <span className="font-medium text-slate-700 bg-slate-100 px-2.5 py-1 rounded text-xs border border-slate-200">
                        {item.jenis_dokumen}
                      </span>
                    </td>
                    <td className="table-cell">
                      <span className={`status-badge ${item.status_dokumen === 'Lengkap' ? 'status-valid' : 'status-revisi'}`}>
                        {item.status_dokumen}
                      </span>
                    </td>
                    <td className="table-cell text-sm text-slate-600">{item.keterangan || '-'}</td>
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
