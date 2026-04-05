import { PrismaClient } from "@prisma/client"
import Link from "next/link"
import { ArrowLeft, Save } from "lucide-react"
import { createMaintenance } from "@/actions/maintenance"

const prisma = new PrismaClient()

export default async function AddMaintenancePage() {
  const nasabahList = await prisma.nasabah.findMany({
    orderBy: { created_at: 'desc' }
  })

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/maintenance" className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-slate-50 transition-colors text-slate-500">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Catat Maintenance Baru</h2>
          <p className="text-sm text-slate-500">Bukan untuk Off Name! Khusus mencatat perbaikan sistematis database.</p>
        </div>
      </div>

      <div className="glass-panel p-6">
        <form action={createMaintenance} className="space-y-5">
          
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Pilih Nasabah <span className="text-red-500">*</span></label>
            <select name="idNasabah" required className="input-field bg-white">
              <option value="">-- Pilih target nasabah --</option>
              {nasabahList.map(n => (
                <option key={n.id_nasabah} value={n.id_nasabah}>{n.kode_nasabah} - {n.nama_lengkap}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Jenis Perbaikan <span className="text-red-500">*</span></label>
            <input type="text" name="jenisPerbaikan" required placeholder="Contoh: Merapikan Format Alamat" className="input-field" />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Deskripsi Detail <span className="text-red-500">*</span></label>
            <textarea name="deskripsi" required rows={3} placeholder="Apa yang diperbaiki dari data tersebut?" className="input-field resize-none"></textarea>
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-gray-100">
            <Link href="/dashboard/maintenance" className="btn-secondary">
              Batal
            </Link>
            <button type="submit" className="btn-primary flex items-center gap-2">
              <Save className="w-4 h-4" />
              <span>Simpan Catatan</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
