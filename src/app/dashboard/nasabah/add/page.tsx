import { createNasabah } from "@/actions/nasabah"
import Link from "next/link"
import { ArrowLeft, Save } from "lucide-react"

export default function AddNasabahPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/nasabah" className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-slate-50 transition-colors text-slate-500">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Tambah Nasabah Baru</h2>
          <p className="text-sm text-slate-500">Data nasabah yang ditambahkan akan berstatus Pending dan masuk antrean validasi.</p>
        </div>
      </div>

      <div className="glass-panel p-6">
        <form action={createNasabah} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Nomor Induk Kependudukan (NIK) <span className="text-red-500">*</span></label>
              <input type="text" name="nik" required maxLength={16} placeholder="16 digit NIK" className="input-field" />
            </div>
            
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Nama Lengkap (Sesuai KTP) <span className="text-red-500">*</span></label>
              <input type="text" name="namaLengkap" required placeholder="Nama lengkap" className="input-field" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Alamat Lengkap <span className="text-red-500">*</span></label>
            <textarea name="alamat" required rows={3} placeholder="Alamat sesuai domisili / KTP" className="input-field resize-none"></textarea>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Nomor Telepon / HP <span className="text-red-500">*</span></label>
            <input type="tel" name="noTelepon" required placeholder="Contoh: 081234567890" className="input-field" />
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-gray-100">
            <Link href="/dashboard/nasabah" className="btn-secondary">
              Batal
            </Link>
            <button type="submit" className="btn-primary flex items-center gap-2">
              <Save className="w-4 h-4" />
              <span>Simpan Data</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
