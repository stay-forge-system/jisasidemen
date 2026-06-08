// Ubah import ke Prisma Client Anda
import { prisma } from "@/lib/prisma/client"; 

export async function getBreakfastOrder(id: string) {
  // Ganti query Supabase lama Anda dengan query Prisma
  const order = await prisma.breakfastOrder.findUnique({
    where: { id: id },
  });
  
  return order;
}