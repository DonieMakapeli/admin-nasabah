import { PrismaClient } from "@prisma/client"
import { CheckCircle, XCircle } from "lucide-react"
import { approveValidasi, tolakValidasi } from "@/actions/validasi"

const prisma = new PrismaClient()

export default async function ValidasiDataPage() {
  const validasiList = await prisma.validasi_data.findMany({
    include: { nasabah: true },
    orderBy: { tanggal_validasi: 'desc' }
  })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Antrean Validasi Data</h2>
        <p className="text-sm text-slate-500 mt-1">Daftar pencocokan data nasabah dengan berkas fisik (KTP/KMS).</p>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                <th className="table-header">Tanggal Validasi</th>
                <th className="table-header">Atas Nama</th>
                <th className="table-header">Status Validasi</th>
                <th className="table-header">Validator</th>
                <th className="table-header">Catatan</th>
                <th className="table-header text-right">Aksi Pengecekan</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {validasiList.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">Semua data telah tervalidasi. Antrean kosong.</td>
                </tr>
              ) : (
                validasiList.map((item) => (
                  <tr key={item.id_validasi} className="hover:bg-slate-50 transition-colors">
                    <td className="table-cell whitespace-nowrap text-slate-500">{item.tanggal_validasi.toLocaleDateString('id-ID')}</td>
                    <td className="table-cell">
                      <div className="font-bold text-slate-800">{item.nasabah.nama_lengkap}</div>
                      <div className="text-xs text-slate-500 font-medium">KODE: {item.nasabah.kode_nasabah}</div>
                    </td>
                    <td className="table-cell">
                      <span className={`status-badge ${item.status_validasi === 'Valid' ? 'status-valid' : item.status_validasi === 'Revisi' ? 'status-revisi' : 'status-pending'}`}>
                        {item.status_validasi}
                      </span>
                    </td>
                    <td className="table-cell text-sm font-medium">{item.validator}</td>
                    <td className="table-cell text-sm text-slate-600 max-w-xs">{item.catatan_validasi || '-'}</td>
                    <td className="table-cell text-right space-x-2">
                       {item.status_validasi === 'Pending' && (
                         <div className="flex justify-end gap-2">
                           <form action={approveValidasi.bind(null, item.id_validasi, item.id_nasabah)}>
                             <button type="submit" className="inline-flex items-center gap-1 px-2 py-1 bg-green-50 text-green-700 hover:bg-green-100 rounded text-xs font-medium transition-colors border border-green-200">
                               <CheckCircle className="w-3 h-3" /> Approve
                             </button>
                           </form>
                           <form action={tolakValidasi.bind(null, item.id_validasi, item.id_nasabah)}>
                             <button type="submit" className="inline-flex items-center gap-1 px-2 py-1 bg-red-50 text-red-700 hover:bg-red-100 rounded text-xs font-medium transition-colors border border-red-200">
                               <XCircle className="w-3 h-3" /> Tolak/Revisi
                             </button>
                           </form>
                         </div>
                       )}
                       {item.status_validasi !== 'Pending' && (
                         <span className="text-xs text-slate-400">Selesai</span>
                       )}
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
