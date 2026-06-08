import { prisma } from '@/lib/prisma/client'
import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  const menus = await prisma.menu.findMany({
    orderBy: { created_at: 'desc' },
  })
  return NextResponse.json(menus)
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { name, description, price, image_url, category, tags, is_free } = body

  const menu = await prisma.menu.create({
    data: {
      name,
      description,
      price: parseInt(price),
      image_url,
      category,
      tags: tags || [],
      is_free: is_free || false,
    },
  })

  return NextResponse.json(menu)
}