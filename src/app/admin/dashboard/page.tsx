import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma/client'
import { BookDown, FileChartPie, Hotel, Utensils } from 'lucide-react'

export default async function DashboardPage() {
  const session = await auth()
  if (!session || !session.user) redirect('/admin/login')

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const [totalOrders, todayOrders, totalMenus, totalRooms, occupiedRooms] =
    await Promise.all([
      prisma.breakfastOrder.count(),
      prisma.breakfastOrder.count({
        where: { created_at: { gte: today } },
      }),
      prisma.menu.count({ where: { is_active: true } }),
      prisma.room.count(),
      prisma.room.count({ where: { status: 'occupied' } }),
    ])

  const stats = [
    {
      label: 'Total Orders Hari Ini',
      value: todayOrders,
      icon: BookDown,
      color: 'bg-blue-500/10 border-blue-500/20',
    },
    {
      label: 'Total Orders',
      value: totalOrders,
      icon: FileChartPie,
      color: 'bg-purple-500/10 border-purple-500/20',
    },
    {
      label: 'Menu Aktif',
      value: totalMenus,
      icon: Utensils,
      color: 'bg-green-500/10 border-green-500/20',
    },
    {
      label: 'Kamar Terisi',
      value: `${occupiedRooms}/${totalRooms}`,
      icon: Hotel,
      color: 'bg-orange-500/10 border-orange-500/20',
    },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">
          Selamat datang, {session.user?.name} 👋
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.label}
              className={`rounded-xl border p-5 ${stat.color}`}
            >
              <Icon size={28} className="text-white" />

              <p className="text-3xl font-bold text-white mt-3">
                {stat.value}
              </p>

              <p className="text-sm text-gray-400 mt-1">
                {stat.label}
              </p>
            </div>
          )
        })}
      </div>

      <div className="bg-[#161616] rounded-xl border border-white/10 p-6">
        <h2 className="text-lg font-semibold text-white mb-4">
          Order Terbaru Hari Ini
        </h2>
        <RecentOrders today={today} />
      </div>
    </div>
  )
}

async function RecentOrders({ today }: { today: Date }) {
  const orders = await prisma.breakfastOrder.findMany({
    where: { created_at: { gte: today } },
    orderBy: { created_at: 'desc' },
    take: 10,
  })

  if (orders.length === 0) {
    return (
      <p className="text-gray-400 text-sm text-center py-8">
        Belum ada order hari ini
      </p>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-gray-400 border-b border-white/10">
            <th className="text-left pb-3">Order ID</th>
            <th className="text-left pb-3">Nama Tamu</th>
            <th className="text-left pb-3">Kamar</th>
            <th className="text-left pb-3">Pax</th>
            <th className="text-left pb-3">Waktu</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-b border-white/5 hover:bg-white/5">
              <td className="py-3 text-gray-300 font-mono text-xs">{order.id}</td>
              <td className="py-3 text-white">{order.guest_name}</td>
              <td className="py-3 text-gray-300">{order.room}</td>
              <td className="py-3 text-gray-300">{order.pax}</td>
              <td className="py-3 text-gray-400">
                {new Date(order.created_at).toLocaleTimeString('id-ID', {
                  timeZone: 'Asia/Makassar',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}