"use server"

import { PrismaClient } from "@prisma/client"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"

const prisma = new PrismaClient()

export async function logAktivitas(namaAktivitas: string, deskripsi: string) {
  try {
    const session = await getServerSession(authOptions)
    const adminName = session?.user?.name || "System"
    
    await prisma.log_aktivitas.create({
      data: {
        nama_aktivitas: namaAktivitas,
        deskripsi: deskripsi,
        admin: adminName
      }
    })
  } catch (error) {
    console.error("Gagal mencatat log:", error)
  }
}
