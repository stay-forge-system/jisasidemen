import { supabase } from "@/lib/supabase/client"

import { CreateBreakfastOrderPayload } from "@/types"

export async function createBreakfastOrder(
  payload: CreateBreakfastOrderPayload
) {
  const { data, error } = await supabase
    .from("breakfast_orders")
    .insert(payload)
    .select()
    .single()

  if (error) {
    throw error
  }

  return data
}