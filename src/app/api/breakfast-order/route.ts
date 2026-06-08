import { prisma } from '@/lib/prisma/client'

async function generateOrderId() {
  const today = new Date()
    
  // Format tanggal: 27052026
  const day = String(today.getDate()).padStart(2, '0')
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const year = today.getFullYear()
  const dateStr = `${day}${month}${year}`

  // Hitung order hari ini
  const startOfDay = new Date(today.setHours(0, 0, 0, 0))
  const count = await prisma.breakfastOrder.count({
    where: {
      created_at: { gte: startOfDay }
    }
  })

  const sequence = String(count + 1).padStart(3, '0')
  return `JS-BFAST-${dateStr}-${sequence}`
}

export async function POST(req: Request) {
  const { guest_name, pax, room } = await req.json()
  const id = await generateOrderId()

  const order = await prisma.breakfastOrder.create({
    data: { id, guest_name, pax, room }
  })

  return Response.json(order)
}