import { prisma } from '@/lib/prisma/client'
import { NextRequest, NextResponse } from 'next/server'
import * as UAParser from 'ua-parser-js'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { email, status, userId } = body

  const userAgent = req.headers.get('user-agent') || ''
  const parser = new UAParser.UAParser(userAgent)
  const result = parser.getResult()

  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0] ||
    req.headers.get('x-real-ip') ||
    'Unknown'

  const device =
    `${result.device.vendor || ''} ${result.device.model || ''}`.trim() ||
    'Desktop/Laptop'

  const browser =
    `${result.browser.name || 'Unknown'} ${result.browser.version || ''}`.trim()

  await prisma.loginActivity.create({
    data: {
      email,
      status,
      ip_address: ip,
      device,
      browser,
      user_id: userId || null,
    },
  })

  return NextResponse.json({ success: true })
}