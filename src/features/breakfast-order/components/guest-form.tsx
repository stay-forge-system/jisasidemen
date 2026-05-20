"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { User, UtensilsCrossed } from "lucide-react"
import PaxCard from "./pax-card"
import { createBreakfastOrder } from "../services/create-breakfast-order"


export default function GuestForm() {
  const router = useRouter()
  const [guestName, setGuestName] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSelectPax(pax: number) {
    if (!guestName.trim()) {
      alert("Nama wajib diisi")
      return
    }
    try {
      setLoading(true)
      const order = await createBreakfastOrder({ guest_name: guestName, pax })
      router.push(`/order/${order.id}`)
    } catch (error) {
      console.error(error)
      alert("Gagal membuat order")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md rounded-[20px] border border-(--color-secondary)/10 bg-(--color-secondary) backdrop-blur-md p-8">

      {/* HEADER */}
      <div className="flex flex-col items-center">
        <div className="w-24 h-24 rounded-full bg-(--color-primary)/10 flex items-center justify-center">
          <UtensilsCrossed className="w-12 h-12 text-(--color-primary)" />
        </div>

        <h2 className="mt-6 text-3xl text-(--color-primary) font-semibold">
          Good Morning
        </h2>

        <p className="mt-2 text-(--color-primary)/70 font-light italic text-center">
          Slowing down the pace, starting with my plate.
        </p>
      </div>

      {/* FLOATING OUTLINED INPUT */}
      <div className="mt-8">
        <div className="relative">
          <div className="relative h-16 rounded-2xl border border-(--color-primary)/30 bg-(--color-secondary) transition-all duration-300 hover:border-(--color-primary)/60 focus-within:border-(--color-primary) focus-within:shadow-[0_0_0_3px_rgba(0,64,48,0.15)]">

            {/* INPUT */}
            <div className="flex items-center h-full px-4">
              <User className="w-5 h-5 text-(--color-primary)" />
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder=" "
                className="peer w-full h-full bg-transparent outline-none text-(--color-primary) pl-3 pt-2"
              />
              {/* LABEL */}
              <label className="absolute left-12 px-2 bg-(--color-secondary) pointer-events-none transition-all duration-300 text-(--color-primary)/50 top-1/2 -translate-y-1/2 peer-focus:-top-3 peer-focus:translate-y-0 peer-focus:text-sm peer-focus:text-(--color-primary) peer-not-placeholder-shown:-top-3 peer-not-placeholder-shown:translate-y-0 peer-not-placeholder-shown:text-sm peer-not-placeholder-shown:text-(--color-primary)">
                Guest Name
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* PAX */}
      <div className="mt-6 space-y-4">
        <PaxCard pax={1} description="free breakfast for 1 person" onClick={() => handleSelectPax(1)} />
        <PaxCard pax={2} description="free breakfast for 2 person" onClick={() => handleSelectPax(2)} />
      </div>

      {/* LOADING */}
      {loading && (
        <p className="font-nunito text-(--color-primary) text-center mt-4">
          Loading...
        </p>
      )}

      {/* FOOTER */}
      <p className="font-(--font-nunito) mt-8 text-center text-sm text-(--color-primary)/70">
        Each main course can be accompanied by a {" "}
        <span className="text-(--color-accent) font-semibold">Free Fruit Platter</span> or{" "}
        <span className="text-(--color-accent) font-semibold">Balinese Snack</span>
      </p>
    </div>
  )
}