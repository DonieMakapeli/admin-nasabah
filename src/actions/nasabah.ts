"use server"

import { PrismaClient } from "@prisma/client"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { logAktivitas } from "./logger"

const prisma = new PrismaClient()

async function generateKodeNasabah() {
  const lastNasabah = await prisma.nasabah.findFirst({
    orderBy: { created_at: 'desc' }
  })

  // If there's an NSB format, find maximum. But ordering desc might be enough for a prototype.
  if (!lastNasabah || !lastNasabah.kode_nasabah.startsWith('NSB')) {
    return 'NSB001'
  }

  const numPart = lastNasabah.kode_nasabah.substring(3)
  const nextNum = parseInt(numPart, 10) + 1
  return `NSB${String(nextNum).padStart(3, '0')}`
}

export async function createNasabah(formData: FormData) {
  const nik = formData.get('nik') as string
  const namaLengkap = formData.get('namaLengkap') as string
  const alamat = formData.get('alamat') as string
  const noTelepon = formData.get('noTelepon') as string

  if (!nik || !namaLengkap) throw new Error("Data tidak lengkap")

  const newKode = await generateKodeNasabah()

  const nasabah = await prisma.nasabah.create({
    data: {
      kode_nasabah: newKode,
      nik,
      nama_lengkap: namaLengkap,
      alamat,
      nomor_telepon: noTelepon,
      status_data: 'Pending'
    }
  })

  // Create pending validation
  await prisma.validasi_data.create({
    data: {
      id_nasabah: nasabah.id_nasabah,
      status_validasi: 'Pending',
      catatan_validasi: 'Data baru masuk, menunggu pengecekan fisik.',
      validator: 'Sistem'
    }
  })

  await logAktivitas("Tambah Data Nasabah", `Mendaftarkan nasabah baru dengan kode ${newKode} (${namaLengkap})`)

  revalidatePath('/dashboard/nasabah')
  revalidatePath('/dashboard')
  redirect('/dashboard/nasabah')
}

export async function updateNasabah(id_nasabah: string, formData: FormData) {
  const nik = formData.get('nik') as string
  const namaLengkap = formData.get('namaLengkap') as string
  const alamat = formData.get('alamat') as string
  const noTelepon = formData.get('noTelepon') as string
  const alasan = formData.get('alasan') as string

  if (!alasan) throw new Error("Alasan perubahan wajib diisi untuk pencatatan Off Name")

  const oldData = await prisma.nasabah.findUnique({ where: { id_nasabah } })
  if (!oldData) throw new Error("Nasabah not found")

  const newDataPayload = { 
    nik, 
    nama_lengkap: namaLengkap, 
    alamat, 
    nomor_telepon: noTelepon 
  }

  // Auto Off-Name Tracking (perubahan_data)
  await prisma.perubahan_data.create({
    data: {
      id_nasabah: id_nasabah,
      data_lama: JSON.stringify({ 
        nik: oldData.nik, 
        nama_lengkap: oldData.nama_lengkap, 
        alamat: oldData.alamat, 
        nomor_telepon: oldData.nomor_telepon 
      }),
      data_baru: JSON.stringify(newDataPayload),
      alasan_perubahan: alasan,
      petugas: 'System - Triggered by Form'
    }
  })

  // Update
  await prisma.nasabah.update({
    where: { id_nasabah },
    data: {
      ...newDataPayload,
      status_data: 'Pending' // Reset to pending to force new validation
    }
  })
  
  await prisma.validasi_data.create({
    data: {
      id_nasabah: id_nasabah,
      status_validasi: 'Pending',
      catatan_validasi: `Data dimodifikasi dengan alasan: ${alasan}. Menunggu validasi ulang.`,
      validator: 'Sistem'
    }
  })

  await logAktivitas("Edit Data Nasabah", `Menyimpan pembaruan data nasabah ${oldData.kode_nasabah} (${namaLengkap}). Memicu Off Name tracker.`)

  revalidatePath('/dashboard/nasabah')
  revalidatePath('/dashboard/perubahan-data')
  redirect('/dashboard/nasabah')
}

export async function deleteNasabah(id_nasabah: string) {
  const target = await prisma.nasabah.findUnique({ where: { id_nasabah }})
  if (target) {
    await logAktivitas("Hapus Data Nasabah", `Menghapus data nasabah ${target.kode_nasabah} beserta seluruh rekam jejak sistemnya.`)
  }
  await prisma.nasabah.delete({ where: { id_nasabah } })
  revalidatePath('/dashboard/nasabah')
  revalidatePath('/dashboard')
}
