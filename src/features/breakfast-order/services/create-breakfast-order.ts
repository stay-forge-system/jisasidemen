import { CreateBreakfastOrderPayload } from "@/types"

export async function createBreakfastOrder(
  payload: CreateBreakfastOrderPayload
) {
  const res = await fetch("/api/breakfast-order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })

  if (!res.ok) throw new Error("Gagal membuat order")

  return res.json()
}