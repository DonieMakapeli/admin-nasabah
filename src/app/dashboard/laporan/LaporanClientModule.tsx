"use client"

import { FileDown, FileSpreadsheet } from "lucide-react"

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function LaporanClientModule({ dataNasabah }: { dataNasabah: any[] }) {
  
  const handleExportPDF = async () => {
    // Dynamic import to avoid SSR issues
    const { default: jsPDF } = await import("jspdf")
    const { default: autoTable } = await import("jspdf-autotable")

    const doc = new jsPDF('landscape')
    doc.text("Laporan Data Administrasi Nasabah", 14, 15)
    doc.setFontSize(10)
    doc.text(`BRI Unit Cipanas - Dicetak pada: ${new Date().toLocaleDateString('id-ID')}`, 14, 22)

    autoTable(doc, {
      startY: 30,
      head: [['Kode Nasabah', 'NIK', 'Nama Lengkap', 'No Telepon', 'Status Data', 'Tanggal Rekam']],
      body: dataNasabah.map(n => [n.kode, n.nik, n.nama, n.telepon, n.status, n.tanggal]),
      theme: 'grid',
      headStyles: { fillColor: [37, 99, 235] } // Blue-600
    })

    doc.save("Laporan-Nasabah-BRI.pdf")
  }

  const handleExportExcel = async () => {
    // Dynamic import
    const XLSX = await import("xlsx")
    
    const worksheet = XLSX.utils.json_to_sheet(dataNasabah)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, "Data Nasabah")
    
    // Auto adjust column widths mildly
    worksheet["!cols"] = [ { wch: 15 }, { wch: 20 }, { wch: 25 }, { wch: 30 }, { wch: 15 }, { wch: 15 }, { wch: 15 } ]

    XLSX.writeFile(workbook, "Rekap-Nasabah-BRI.xlsx")
  }

  return (
    <div className="glass-panel p-8 max-w-2xl">
        <h3 className="text-lg font-bold text-slate-800 mb-6 border-b border-gray-100 pb-4">Export Data Master Nasabah</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button onClick={handleExportPDF} className="flex flex-col items-center justify-center gap-3 p-6 border-2 border-dashed border-red-200 bg-red-50 hover:bg-red-100 hover:border-red-400 rounded-xl transition-all group">
                <FileDown className="w-10 h-10 text-red-500 group-hover:scale-110 transition-transform" />
                <div className="text-center">
                    <span className="block font-bold text-red-700">Export ke PDF</span>
                    <span className="text-xs text-red-500 mt-1">Cetak dokumen format A4 siap lapor.</span>
                </div>
            </button>

            <button onClick={handleExportExcel} className="flex flex-col items-center justify-center gap-3 p-6 border-2 border-dashed border-emerald-200 bg-emerald-50 hover:bg-emerald-100 hover:border-emerald-400 rounded-xl transition-all group">
                <FileSpreadsheet className="w-10 h-10 text-emerald-500 group-hover:scale-110 transition-transform" />
                <div className="text-center">
                    <span className="block font-bold text-emerald-700">Export ke Excel</span>
                    <span className="text-xs text-emerald-600 mt-1">Ekstraksi ke spreadsheet (.xlsx).</span>
                </div>
            </button>
        </div>
    </div>
  )
}
