import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma/client'
import MenuClient from '@/features/admin/components/menu-client'

export default async function MenuPage() {
  const session = await auth()
  if (!session || !session.user) redirect('/admin/login')

  const menus = await prisma.menu.findMany({
    orderBy: { created_at: 'desc' },
  })

  return <MenuClient menus={menus} />
}