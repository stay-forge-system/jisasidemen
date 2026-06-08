"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { User, UtensilsCrossed, School, AlertCircle } from "lucide-react"
import PaxCard from "./pax-card"
import { createBreakfastOrder } from "../services/create-breakfast-order"

const ERROR_COLOR = "rgb(248 113 113)"
const ERROR_SHADOW = "0 0 0 3px rgba(248,113,113,0.15)"

export default function GuestForm() {
  const router = useRouter()
  const [guestName, setGuestName] = useState("")
  const [room, setRoom] = useState("")
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({ name: false, room: false })

  async function handleSelectPax(pax: number) {
    const nameErr = !guestName.trim()
    const roomErr = !room

    if (nameErr || roomErr) {
      setErrors({ name: nameErr, room: roomErr })
      return
    }

    try {
      setLoading(true)
      const order = await createBreakfastOrder({ guest_name: guestName, pax, room })
      router.push(`/order/${order.id}`)
    } catch (error) {
      console.error(error)
      alert("Gagal membuat order")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-sm sm:max-w-md rounded-[20px] border border-(--color-secondary)/10 bg-(--color-secondary) backdrop-blur-md p-6 sm:p-8">

      {/* HEADER */}
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-(--color-primary)/10 flex items-center justify-center">
          <UtensilsCrossed className="w-8 h-8 sm:w-12 sm:h-12 text-(--color-primary)" />
        </div>
        <h2 className="mt-4 sm:mt-6 text-2xl sm:text-3xl text-(--color-primary) font-semibold">
          Breakfast Order
        </h2>
        <p className="mt-2 text-sm sm:text-base text-(--color-primary)/70 font-light italic text-center">
          Slowing down the pace, starting with my plate.
        </p>
      </div>

      {/* INPUT ROW */}
      <div className="mt-6 sm:mt-8 flex gap-4 items-start">

        {/* GUEST NAME */}
        <div className="flex-1 flex flex-col gap-1">
          <label
            className="text-sm font-medium pl-1 transition-colors duration-300"
            style={{ color: errors.name ? ERROR_COLOR : "rgba(0,64,48,0.7)" }}
          >
            Guest Name
          </label>
          <div
            className="relative h-12 sm:h-14 rounded-xl border bg-(--color-secondary)/60 transition-all duration-300 hover:border-(--color-primary)/60 focus-within:border-(--color-primary) focus-within:shadow-[0_0_0_3px_rgba(0,64,48,0.15)]"
            style={errors.name
              ? { borderColor: ERROR_COLOR, boxShadow: ERROR_SHADOW }
              : { borderColor: "rgba(0,64,48,0.3)" }
            }
          >
            <div className="flex items-center h-full px-3 gap-2">
              <User
                className="w-4 h-4 shrink-0"
                style={{ color: errors.name ? ERROR_COLOR : "rgba(0,64,48,0.5)" }}
              />
              <input
                type="text"
                value={guestName}
                onChange={(e) => {
                  setGuestName(e.target.value)
                  if (errors.name) setErrors(prev => ({ ...prev, name: false }))
                }}
                placeholder="Name..."
                className="w-full h-full bg-transparent outline-none text-(--color-primary) text-base placeholder:text-(--color-primary)/30"
              />
            </div>
          </div>
          {errors.name && (
            <div className="flex items-center gap-1 pl-1 text-xs" style={{ color: ERROR_COLOR }}>
              <AlertCircle className="w-3 h-3 shrink-0" />
              <span>Name must be filled in</span>
            </div>
          )}
        </div>

        {/* KAMAR */}
        <div className="w-28 sm:w-32 flex flex-col gap-1">
          <label
            className="text-sm font-medium pl-1 transition-colors duration-300"
            style={{ color: errors.room ? ERROR_COLOR : "rgba(0,64,48,0.7)" }}
          >
            Room Number
          </label>
          <div
            className="relative h-12 sm:h-14 rounded-xl border bg-(--color-secondary)/60 transition-all duration-300 hover:border-(--color-primary)/60 focus-within:border-(--color-primary) focus-within:shadow-[0_0_0_3px_rgba(0,64,48,0.15)]"
            style={errors.room
              ? { borderColor: ERROR_COLOR, boxShadow: ERROR_SHADOW }
              : { borderColor: "rgba(0,64,48,0.3)" }
            }
          >
            <div className="flex items-center h-full px-3 gap-2">
              <School
                className="w-4 h-4 shrink-0 z-10 pointer-events-none"
                style={{ color: errors.room ? ERROR_COLOR : "rgba(0,64,48,0.5)" }}
              />
              <select
                value={room}
                onChange={(e) => {
                  setRoom(e.target.value)
                  if (errors.room) setErrors(prev => ({ ...prev, room: false }))
                }}
                className="absolute inset-0 w-full h-full pr-8 pl-9 bg-transparent outline-none text-base text-(--color-primary) appearance-none cursor-pointer rounded-xl"
              >
                <option value="" disabled hidden>-</option>
                <option value="101">101</option>
                <option value="102">102</option>
                <option value="103">103</option>
                <option value="104">104</option>
              </select>
            </div>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-(--color-primary)/50 z-10">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
          {errors.room && (
            <div className="flex items-center gap-1 pl-1 text-xs" style={{ color: ERROR_COLOR }}>
              <AlertCircle className="w-3 h-3 shrink-0" />
              <span>Select room</span>
            </div>
          )}
        </div>

      </div>

      {/* PAX */}
      <div className="mt-5 sm:mt-6 space-y-3 sm:space-y-4">
        <PaxCard pax={1} description="free breakfast for 1 person" onClick={() => handleSelectPax(1)} />
        <PaxCard pax={2} description="free breakfast for 2 person" onClick={() => handleSelectPax(2)} />
      </div>

      {loading && (
        <p className="text-(--color-primary) text-center mt-4 text-sm">Loading...</p>
      )}

      {/* FOOTER */}
      <p className="mt-6 sm:mt-8 text-center text-xs sm:text-sm text-(--color-primary)/70">
        Each main course can be accompanied by a{" "}
        <span className="text-(--color-accent) font-semibold">Free Fruit Platter</span> or{" "}
        <span className="text-(--color-accent) font-semibold">Balinese Snack</span>
      </p>
    </div>
  )
}