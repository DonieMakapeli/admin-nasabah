"use server"

import { PrismaClient } from "@prisma/client"
import { revalidatePath } from "next/cache"
import { logAktivitas } from "./logger"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

const prisma = new PrismaClient()

export async function approveValidasi(id_validasi: string, id_nasabah: string) {
  const session = await getServerSession(authOptions)
  const validator = session?.user?.name || "Administrator"

  await prisma.validasi_data.update({
    where: { id_validasi },
    data: {
      status_validasi: 'Valid',
      validator: validator,
      catatan_validasi: 'Validasi dokumen disetujui.'
    }
  })

  await prisma.nasabah.update({
    where: { id_nasabah },
    data: { status_data: 'Valid' }
  })

  await logAktivitas("Approve Validasi", `Persetujuan validasi data nasabah ID: ${id_nasabah}`)

  revalidatePath('/dashboard/validasi')
  revalidatePath('/dashboard/nasabah')
  revalidatePath('/dashboard')
}

export async function tolakValidasi(id_validasi: string, id_nasabah: string) {
  const session = await getServerSession(authOptions)
  const validator = session?.user?.name || "Administrator"

  await prisma.validasi_data.update({
    where: { id_validasi },
    data: {
      status_validasi: 'Revisi',
      validator: validator,
      catatan_validasi: 'Terdapat ketidakcocokan data, mohon verifikasi ulang.'
    }
  })

  await prisma.nasabah.update({
    where: { id_nasabah },
    data: { status_data: 'Revisi' }
  })

  await logAktivitas("Tolak Validasi (Revisi)", `Penolakan/Permintaan revisi data nasabah ID: ${id_nasabah}`)

  revalidatePath('/dashboard/validasi')
  revalidatePath('/dashboard/nasabah')
  revalidatePath('/dashboard')
}
