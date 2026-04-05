import { PrismaClient } from "@prisma/client"
import Link from "next/link"
import { ArrowLeft, Save } from "lucide-react"
import { createDokumen } from "@/actions/dokumen"

const prisma = new PrismaClient()

export default async function AddDokumenPage() {
  const nasabahList = await prisma.nasabah.findMany({
    orderBy: { created_at: 'desc' }
  })

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/dokumen" className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-slate-50 transition-colors text-slate-500">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Catat Arsip Dokumen Baru</h2>
          <p className="text-sm text-slate-500">Rekam status kelengkapan fisik berkas administrasi nasabah (KTP, KK, Formulir).</p>
        </div>
      </div>

      <div className="glass-panel p-6">
        <form action={createDokumen} className="space-y-5">
          
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Pilih Nasabah <span className="text-red-500">*</span></label>
            <select name="idNasabah" required className="input-field bg-white">
              <option value="">-- Pilih target nasabah --</option>
              {nasabahList.map(n => (
                <option key={n.id_nasabah} value={n.id_nasabah}>{n.kode_nasabah} - {n.nama_lengkap}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Kategori Berkas <span className="text-red-500">*</span></label>
              <select name="jenisDokumen" required className="input-field bg-white">
                <option value="">-- Kategori --</option>
                <option value="KTP & KK">KTP & Kartu Keluarga</option>
                <option value="Buku Rekening Pindahan">Buku Rekening Pindahan</option>
                <option value="Formulir C1 / Pengajuan">Formulir Pendaftaran Fisik</option>
                <option value="Surat Penugasan">Surat Penugasan / Kuasa</option>
                <option value="Arsip Lainnya">Lainnya...</option>
              </select>
            </div>
            
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Status Kelengkapan <span className="text-red-500">*</span></label>
              <select name="statusDokumen" required className="input-field bg-white">
                 <option value="Lengkap">Lengkap (Diarsipkan)</option>
                 <option value="Belum Lengkap">Belum Lengkap (Perlu Revisi)</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Keterangan / Posisi Map</label>
            <textarea name="keterangan" rows={2} placeholder="Contoh: Dokumen diletakkan di lemari arsip B2" className="input-field resize-none"></textarea>
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-gray-100">
            <Link href="/dashboard/dokumen" className="btn-secondary">
              Batal
            </Link>
            <button type="submit" className="btn-primary flex items-center gap-2">
              <Save className="w-4 h-4" />
              <span>Simpan & Arsipkan</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
