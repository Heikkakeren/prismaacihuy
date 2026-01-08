import { PrismaClient, UserRole } from '@prisma/client'
import bcrypt from 'bcryptjs'

// Inisialisasi PrismaClient
const prisma = new PrismaClient()

async function main() {
  console.log('🌌 Seeding database...')

  try {
    // Clear existing data - urutan penting!
    console.log('🧹 Clearing existing data...')
    
    // Cek koneksi database dulu
    await prisma.$connect()
    console.log('✅ Connected to database')

    // Hapus data dengan urutan yang benar (hindari foreign key constraint)
    await prisma.spaceStation.deleteMany()
    console.log('✅ Cleared space_stations')
    
    await prisma.user.deleteMany()
    console.log('✅ Cleared users')

    // Create Space Station
    console.log('🚀 Creating space station...')
    const station = await prisma.spaceStation.create({
      data: {
        name: 'PrismaCihuy Alpha',
        status: 'Operational',
        orbit: 'Low Earth Orbit (LEO)',
        crewCount: 3
      }
    })
    console.log(`✅ Created space station: ${station.name}`)

    // Hash passwords
    console.log('🔐 Hashing passwords...')
    const adminPassword = await bcrypt.hash('admin123', 10)
    const pilotPassword = await bcrypt.hash('pilot123', 10)
    const cadetPassword = await bcrypt.hash('user123', 10)

    // Create default users
    console.log('👨‍🚀 Creating users...')
    const users = await Promise.all([
      prisma.user.create({
        data: {
          email: 'admin@space.com',
          password: adminPassword,
          name: 'Commander Admin',
          role: UserRole.ADMIN,
          callSign: 'COMMAND-1',
          specialization: 'Station Command',
          missionCount: 12,
          status: 'Active'
        }
      }),
      prisma.user.create({
        data: {
          email: 'pilot@space.com',
          password: pilotPassword,
          name: 'Pilot Nova',
          role: UserRole.PILOT,
          callSign: 'NOVA-7',
          specialization: 'Navigation & Piloting',
          missionCount: 8,
          status: 'Active'
        }
      }),
      prisma.user.create({
        data: {
          email: 'cadet@space.com',
          password: cadetPassword,
          name: 'Space Cadet',
          role: UserRole.CADET,
          callSign: 'CADET-42',
          specialization: 'Engineering',
          missionCount: 1,
          status: 'Active'
        }
      })
    ])

    console.log('✅ Database seeded successfully!')
    console.log('\n📋 User Credentials:')
    console.log('===================')
    console.log('1. Admin:    admin@space.com / admin123')
    console.log('2. Pilot:    pilot@space.com / pilot123')
    console.log('3. Cadet:    cadet@space.com / user123')
    console.log('\n🚀 Space Station: PrismaCihuy Alpha')
    console.log('📊 Total Crew: 3 astronauts')

  } catch (error) {
    console.error('❌ Seeding error:', error)
    throw error
  }
}

// Jalankan seeding
main()
  .catch((e) => {
    console.error('❌ Failed to seed database:', e.message)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })