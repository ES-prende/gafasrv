import { headers } from 'next/headers'
import { NextResponse } from 'next/server'
import { Webhook } from 'svix'

import { deleteClerkUser, syncClerkUser } from '@/lib/auth/sync-user'

// Clerk webhook payload shape (subset we care about).
interface ClerkUserEvent {
  type: 'user.created' | 'user.updated' | 'user.deleted'
  data: {
    id: string
    email_addresses?: Array<{ id: string; email_address: string }>
    primary_email_address_id?: string | null
    first_name?: string | null
    last_name?: string | null
  }
}

export async function POST(req: Request) {
  const secret = process.env.CLERK_WEBHOOK_SECRET
  if (!secret) {
    return NextResponse.json({ error: 'CLERK_WEBHOOK_SECRET not set' }, { status: 500 })
  }

  const headerList = await headers()
  const svixId = headerList.get('svix-id')
  const svixTimestamp = headerList.get('svix-timestamp')
  const svixSignature = headerList.get('svix-signature')

  if (!svixId || !svixTimestamp || !svixSignature) {
    return NextResponse.json({ error: 'Missing svix headers' }, { status: 400 })
  }

  const body = await req.text()
  const wh = new Webhook(secret)

  let event: ClerkUserEvent
  try {
    event = wh.verify(body, {
      'svix-id': svixId,
      'svix-timestamp': svixTimestamp,
      'svix-signature': svixSignature,
    }) as ClerkUserEvent
  } catch (err) {
    console.error('[clerk-webhook] signature verification failed', err)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
  }

  try {
    if (event.type === 'user.deleted') {
      await deleteClerkUser(event.data.id)
      return NextResponse.json({ ok: true })
    }

    const primary = event.data.email_addresses?.find(
      (e) => e.id === event.data.primary_email_address_id,
    )
    const email = primary?.email_address ?? event.data.email_addresses?.[0]?.email_address
    if (!email) {
      return NextResponse.json({ error: 'No email on user' }, { status: 400 })
    }

    await syncClerkUser({
      clerkId: event.data.id,
      email,
      firstName: event.data.first_name,
      lastName: event.data.last_name,
    })

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[clerk-webhook] handler error', err)
    return NextResponse.json({ error: 'Handler error' }, { status: 500 })
  }
}
