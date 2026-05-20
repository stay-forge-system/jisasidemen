type Props = {
  params: {
    id: string
  }
}

export default function OrderPage({
  params,
}: Props) {
  return (
    <main className="min-h-screen bg-[#0D4D43] text-white p-10">
      <h1 className="text-3xl font-bold">
        Order Created
      </h1>

      <p className="mt-4">
        Order ID: {params.id}
      </p>
    </main>
  )
}