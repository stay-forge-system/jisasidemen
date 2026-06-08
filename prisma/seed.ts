import * as dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })


import bcrypt from 'bcryptjs'
import { prisma } from '../src/lib/prisma/client'

async function main() {
  console.log('🌱 Seeding...')

  await prisma.user.upsert({
    where: { email: 'wayanwahyu2112@gmail.com' },
    update: {},
    create: {
      name: 'Super Admin JISA',
      email: 'wayanwahyu2112@gmail.com',
      password: await bcrypt.hash('@Am211215aN', 12),
      role: 'superadmin',
    },
  })

  console.log('✅ Seeding selesai!')
  console.log('👤 Super Admin')
  console.log('   📧 wayanwahyu2112@gmail.com')
  console.log('   🔑 @Am211215aN')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())