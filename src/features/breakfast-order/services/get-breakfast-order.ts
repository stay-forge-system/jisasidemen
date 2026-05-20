import { supabase } from "@/lib/supabase/client"

export async function getBreakfastOrder(
  id: string
) {
  const { data, error } = await supabase
    .from("breakfast_orders")
    .select("*")
    .eq("id", id)
    .single()

  if (error) {
    throw error
  }

  return data
}