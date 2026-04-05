"use server"

import { PrismaClient } from "@prisma/client"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { logAktivitas } from "./logger"

const prisma = new PrismaClient()

export async function createDokumen(formData: FormData) {
  const idNasabah = formData.get('idNasabah') as string
  const jenisDokumen = formData.get('jenisDokumen') as string
  const statusDokumen = formData.get('statusDokumen') as string
  const keterangan = formData.get('keterangan') as string

  if (!idNasabah || !jenisDokumen || !statusDokumen) throw new Error("Data tidak lengkap")

  const target = await prisma.nasabah.findUnique({ where: { id_nasabah: idNasabah }})

  await prisma.dokumen_administrasi.create({
    data: {
      id_nasabah: idNasabah,
      jenis_dokumen: jenisDokumen,
      status_dokumen: statusDokumen,
      keterangan: keterangan || 'Tidak ada keterangan tambahan.'
    }
  })

  await logAktivitas("Input/Arsip Dokumen", `Pencatatan berkas fisik ${jenisDokumen} untuk Nasabah ${target?.kode_nasabah}`)

  revalidatePath('/dashboard/dokumen')
  revalidatePath('/dashboard/log-aktivitas')
  redirect('/dashboard/dokumen')
}
