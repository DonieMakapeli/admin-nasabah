import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export default async function PerubahanDataPage() {
  const perubahanList = await prisma.perubahan_data.findMany({
    include: { nasabah: true },
    orderBy: { tanggal_perubahan: 'desc' }
  })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Pusat Catatan Perubahan Data (Off Name)</h2>
        <p className="text-sm text-slate-500 mt-1">Sistem dokumentasi otomatis pembekuan data rekaman lama dan baru setiap kali profil nasabah diubah.</p>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                <th className="table-header">Waktu Pembaruan</th>
                <th className="table-header">Akun Nasabah</th>
                <th className="table-header">Alasan Perubahan</th>
                <th className="table-header">Snapshot Data (Mesin)</th>
                <th className="table-header">Petugas Executor</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {perubahanList.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">Belum ada pergerakan pembaruan data / Off Name.</td>
                </tr>
              ) : (
                perubahanList.map((item) => (
                  <tr key={item.id_perubahan} className="hover:bg-slate-50 transition-colors">
                    <td className="table-cell whitespace-nowrap text-slate-500 text-xs">
                       {item.tanggal_perubahan.toLocaleDateString('id-ID')} <br/>
                       {item.tanggal_perubahan.toLocaleTimeString('id-ID')}
                    </td>
                    <td className="table-cell">
                      <div className="font-bold text-slate-800">{item.nasabah.nama_lengkap}</div>
                      <div className="text-xs text-slate-500">Kode: {item.nasabah.kode_nasabah}</div>
                    </td>
                    <td className="table-cell text-sm text-slate-600 italic">&quot;{item.alasan_perubahan || '-'}&quot;</td>
                    <td className="table-cell">
                      <div className="flex flex-col gap-1 text-[10px]">
                        <span className="bg-red-50 text-red-600 px-2 pt-0.5 rounded border border-red-100 font-mono overflow-hidden max-w-[200px] truncate" title={item.data_lama}>LAMA: {item.data_lama}</span>
                        <span className="bg-green-50 text-green-700 px-2 pt-0.5 rounded border border-green-100 font-mono overflow-hidden max-w-[200px] truncate" title={item.data_baru}>BARU: {item.data_baru}</span>
                      </div>
                    </td>
                    <td className="table-cell text-sm font-semibold">{item.petugas}</td>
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
