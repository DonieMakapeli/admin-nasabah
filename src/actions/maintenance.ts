"use server"

import { PrismaClient } from "@prisma/client"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { logAktivitas } from "./logger"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

const prisma = new PrismaClient()

export async function createMaintenance(formData: FormData) {
  const session = await getServerSession(authOptions)
  const petugas = session?.user?.name || "Administrator"

  const idNasabah = formData.get('idNasabah') as string
  const jenisPerbaikan = formData.get('jenisPerbaikan') as string
  const deskripsi = formData.get('deskripsi') as string

  if (!idNasabah || !jenisPerbaikan) throw new Error("Data tidak lengkap")

  const target = await prisma.nasabah.findUnique({ where: { id_nasabah: idNasabah }})
  
  await prisma.maintenance_data.create({
    data: {
      id_nasabah: idNasabah,
      jenis_perbaikan: jenisPerbaikan,
      deskripsi_perbaikan: deskripsi,
      petugas: petugas
    }
  })

  await logAktivitas("Catat Maintenance", `Pencatatan perbaikan data sistem untuk Kode NSB: ${target?.kode_nasabah}`)

  revalidatePath('/dashboard/maintenance')
  revalidatePath('/dashboard/log-aktivitas')
  redirect('/dashboard/maintenance')
}
