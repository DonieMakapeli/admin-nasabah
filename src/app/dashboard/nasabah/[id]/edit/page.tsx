import { updateNasabah } from "@/actions/nasabah"
import { PrismaClient } from "@prisma/client"
import Link from "next/link"
import { ArrowLeft, Save, AlertTriangle } from "lucide-react"
import { notFound } from "next/navigation"

const prisma = new PrismaClient()

// Note: params parameter needs to be treated according to Next.js routing requirements
export default async function EditNasabahPage({ params }: { params: { id: string } }) {
  const nasabah = await prisma.nasabah.findUnique({
    where: { id_nasabah: params.id }
  })

  if (!nasabah) {
    notFound()
  }

  const updateAction = updateNasabah.bind(null, nasabah.id_nasabah)

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/nasabah" className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-slate-50 transition-colors text-slate-500">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Ubah Data Nasabah: {nasabah.kode_nasabah}</h2>
          <p className="text-sm text-slate-500">Perubahan data akan otomatis dicatat pada riwayat Off Name.</p>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex gap-3 text-amber-800">
        <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="font-semibold mb-1">Peringatan: Perekam Jejak Otomatis / Off Name</p>
          <p>Jika Anda menyimpan perubahan pada halaman ini, sistem akan otomatis membekukan data lama dan mencatat data baru ke tabel <strong>Perubahan Data (Off Name)</strong>. Status kelengkapan data nasabah ini akan dikembalikan menjadi <strong>Pending</strong> ke antrean validasi petugas.</p>
        </div>
      </div>

      <div className="glass-panel p-6">
        <form action={updateAction} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Nomor Induk Kependudukan (NIK)</label>
              <input type="text" name="nik" defaultValue={nasabah.nik} required maxLength={16} className="input-field" />
            </div>
            
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Nama Lengkap</label>
              <input type="text" name="namaLengkap" defaultValue={nasabah.nama_lengkap} required className="input-field" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Alamat Lengkap</label>
            <textarea name="alamat" defaultValue={nasabah.alamat} required rows={3} className="input-field resize-none"></textarea>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Nomor Telepon / HP</label>
            <input type="tel" name="noTelepon" defaultValue={nasabah.nomor_telepon} required className="input-field" />
          </div>

          <div className="p-4 bg-slate-50 border border-gray-200 rounded-lg space-y-1 mt-6">
            <label className="text-sm font-bold text-slate-800 flex items-center gap-2">
              Alasan Perubahan Data (Wajib) <span className="text-red-500">*</span>
            </label>
            <textarea name="alasan" required rows={2} placeholder="Sebutkan kenapa data diubah (contoh: Pindah alamat, revisi e-KTP, pergantian nomor HP)" className="input-field bg-white"></textarea>
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-gray-100">
            <Link href="/dashboard/nasabah" className="btn-secondary">
              Batal
            </Link>
            <button type="submit" className="btn-primary flex items-center gap-2">
              <Save className="w-4 h-4" />
              <span>Simpan Pembaruan & Catat Off Name</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
