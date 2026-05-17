import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { emails } from '@/emails'

export const dynamic = 'force-dynamic'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: NextRequest) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const { type, to, props } = body as { type?: string; to?: string; props?: Record<string, unknown> }

  if (!to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) {
    return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 })
  }

  if (!type || !(type in emails)) {
    return NextResponse.json({ error: `Unknown email type. Available: ${Object.keys(emails).join(', ')}` }, { status: 400 })
  }

  const email = emails[type as keyof typeof emails]

  try {
    await resend.emails.send({
      from: process.env.EMAIL_FROM ?? 'noreply@example.com',
      to,
      subject: email.subject,
      react: email.render(props ?? {}),
    })

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[send]', err)
    return NextResponse.json({ error: 'Failed to send.' }, { status: 500 })
  }
}
