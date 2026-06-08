export default async function OrderPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params  // ← await params dulu

  return (
    <main>
      <h1>Order Created</h1>
      <p className="mt-4">
        Order ID: {id}
      </p>
    </main>
  )
}