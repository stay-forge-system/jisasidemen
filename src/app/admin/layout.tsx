import { auth } from '@/lib/auth'
import Sidebar from '@/features/admin/components/sidebar'

export const dynamic = 'force-dynamic'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  return (
    <div className="flex h-screen bg-[#0f0f0f] text-white overflow-hidden">
      {session?.user ? (
        <>
          <Sidebar user={session.user} />
          <main className="flex-1 overflow-y-auto p-6">
            {children}
          </main>
        </>
      ) : (
        <div className="flex-1">
          {children}
        </div>
      )}
    </div>
  )
}