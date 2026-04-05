import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding data V2...')

  // 1. Create Admin User
  const admin = await prisma.users.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      nama_admin: 'Administrator Bank',
      username: 'admin',
      password: 'password123',
      role: 'Admin',
    },
  })
  console.log('Admin created:', admin.username)

  // Clear existing logs
  await prisma.log_aktivitas.deleteMany()

  // 2. Create Nasabah
  const dummyNasabahs = [
    { nik: '3201010101900001', nama: 'Budi Santoso', alamat: 'Jl. Merdeka No 10, Cipanas', telp: '081234567890', status: 'Valid' },
    { nik: '3201010202900002', nama: 'Siti Aminah', alamat: 'Perumahan Indah Blok A, Cipanas', telp: '081987654321', status: 'Pending' },
    { nik: '3201010303900003', nama: 'Agus Riyanto', alamat: 'Jl. Raya Cipanas No 45', telp: '081333444555', status: 'Revisi' },
    { nik: '3201010404900004', nama: 'Dewi Lestari', alamat: 'Kp. Pasir Panjang RT 01/02', telp: '085677889900', status: 'Valid' },
  ]

  for (let i = 0; i < dummyNasabahs.length; i++) {
    const data = dummyNasabahs[i]
    // ID Nasabah format: NSB001, NSB002...
    const nsbId = `NSB${String(i + 1).padStart(3, '0')}`
    
    // Create base data
    const nasabah = await prisma.nasabah.create({
      data: {
        kode_nasabah: nsbId,
        nik: data.nik,
        nama_lengkap: data.nama,
        alamat: data.alamat,
        nomor_telepon: data.telp,
        status_data: data.status,
      }
    })

    // Log Activity for each creation
    await prisma.log_aktivitas.create({
      data: {
        nama_aktivitas: 'Input Data Nasabah Baru',
        deskripsi: `Sistem mencatat pembuatan data Nasabah dengan Kode: ${nsbId}`,
        admin: admin.nama_admin
      }
    })

    // Add associated dummy records based on status
    if (data.status === 'Valid') {
      await prisma.validasi_data.create({
        data: {
          id_nasabah: nasabah.id_nasabah,
          status_validasi: 'Valid',
          catatan_validasi: 'Data sudah sesuai dengan dokumen fisik KMS.',
          validator: admin.nama_admin
        }
      })
      await prisma.dokumen_administrasi.create({
        data: {
          id_nasabah: nasabah.id_nasabah,
          jenis_dokumen: 'KTP & KK',
          status_dokumen: 'Lengkap',
          keterangan: 'Dokumen lengkap dan diarsipkan pada map biru.'
        }
      })
    } else if (data.status === 'Revisi') {
      await prisma.validasi_data.create({
        data: {
          id_nasabah: nasabah.id_nasabah,
          status_validasi: 'Revisi',
          catatan_validasi: 'Nomor telepon tidak aktif, mohon verifikasi ulang KTP.',
          validator: admin.nama_admin
        }
      })
    } else if (data.status === 'Pending') {
      await prisma.dokumen_administrasi.create({
        data: {
          id_nasabah: nasabah.id_nasabah,
          jenis_dokumen: 'Formulir Pendaftaran',
          status_dokumen: 'Belum Lengkap',
          keterangan: 'Tanda tangan nasabah belum lengkap.'
        }
      })
    }

    if (i % 2 === 0) {
      await prisma.maintenance_data.create({
        data: {
          id_nasabah: nasabah.id_nasabah,
          jenis_perbaikan: 'Pembaruan Format Alamat',
          deskripsi_perbaikan: 'Merapikan penulisan RT/RW pada sistem',
          petugas: admin.nama_admin
        }
      })
      
      await prisma.log_aktivitas.create({
        data: {
          nama_aktivitas: 'Maintenance',
          deskripsi: `Melakukan perbaikan format alamat pada ${nsbId}`,
          admin: admin.nama_admin
        }
      })
    }
  }

  console.log('Dummy data V2 seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
