import { prisma } from '@/lib/prisma/client'
import { NextRequest, NextResponse } from 'next/server'

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await req.json()
  const { name, description, price, image_url, category, tags, is_free, is_active } = body

  const menu = await prisma.menu.update({
    where: { id },
    data: {
      name,
      description,
      price: parseInt(price),
      image_url,
      category,
      tags: tags || [],
      is_free,
      is_active,
    },
  })

  return NextResponse.json(menu)
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  await prisma.menu.delete({ where: { id } })

  return NextResponse.json({ success: true })
}