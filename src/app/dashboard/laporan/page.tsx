import { PrismaClient } from "@prisma/client"
import LaporanClientModule from "./LaporanClientModule"

const prisma = new PrismaClient()

export default async function LaporanPage() {
  const nasabahData = await prisma.nasabah.findMany({
    orderBy: { created_at: 'desc' }
  })
  
  // Transform to plain object to pass to client component securely
  const plainData = nasabahData.map(n => ({
      kode: n.kode_nasabah,
      nik: n.nik,
      nama: n.nama_lengkap,
      alamat: n.alamat,
      telepon: n.nomor_telepon,
      status: n.status_data,
      tanggal: n.tanggal_input.toLocaleDateString('id-ID')
  }))

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Pusat Ekstraksi Laporan</h2>
        <p className="text-sm text-slate-500 mt-1">Unduh rekapitulasi data administrasi nasabah ke dalam format fisik (PDF) atau Tabel (Excel).</p>
      </div>

      <LaporanClientModule dataNasabah={plainData} />
    </div>
  )
}
