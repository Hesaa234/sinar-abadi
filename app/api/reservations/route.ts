import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import { appendReservationToSheet } from '@/lib/sheets'
import { SESSIONS, SLOTS_PER_SESSION, CreateReservationPayload } from '@/types'

// GET /api/reservations?date=2024-07-15
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const date = searchParams.get('date')

  if (!date) {
    return NextResponse.json({ success: false, error: 'date is required' }, { status: 400 })
  }

  try {
    const supabase = createServiceClient()
    const { data, error } = await supabase
      .from('reservations')
      .select('session_time, slot_number, name, phone')
      .eq('date', date)
      .eq('status', 'booked')

    if (error) throw error

    // Build session map
    const sessionMap: Record<string, Record<number, { name: string; phone: string } | null>> = {}

    for (const session of SESSIONS) {
      sessionMap[session] = {}
      for (let s = 1; s <= SLOTS_PER_SESSION; s++) {
        sessionMap[session][s] = null
      }
    }

    for (const row of data || []) {
      const t = row.session_time.slice(0, 5) // "19:00:00" -> "19:00"
      if (sessionMap[t]) {
        sessionMap[t][row.slot_number] = { name: row.name, phone: row.phone }
      }
    }

    return NextResponse.json({ success: true, data: sessionMap })
  } catch (err) {
    console.error('[GET /api/reservations]', err)
    return NextResponse.json({ success: false, error: 'Gagal mengambil data' }, { status: 500 })
  }
}

// POST /api/reservations
export async function POST(req: NextRequest) {
  try {
    const body: CreateReservationPayload = await req.json()
    const { date, session_time, slot_number, name, phone, address } = body

    if (!date || !session_time || !slot_number || !name || !phone || !address) {
      return NextResponse.json({ success: false, error: 'Semua field harus diisi' }, { status: 400 })
    }

    const supabase = createServiceClient()

    // Check slot availability
    const { data: existing } = await supabase
      .from('reservations')
      .select('id')
      .eq('date', date)
      .eq('session_time', session_time)
      .eq('slot_number', slot_number)
      .eq('status', 'booked')
      .single()

    if (existing) {
      return NextResponse.json({ success: false, error: 'Slot sudah terisi' }, { status: 409 })
    }

    const { data: reservation, error } = await supabase
      .from('reservations')
      .insert({ date, session_time, slot_number, name, phone, address, status: 'booked' })
      .select()
      .single()

    if (error) throw error

    // Sync to Google Sheets (non-blocking)
    appendReservationToSheet(reservation).catch(console.error)

    return NextResponse.json({ success: true, data: reservation }, { status: 201 })
  } catch (err: unknown) {
    const pg = err as { code?: string }
    if (pg?.code === '23505') {
      return NextResponse.json({ success: false, error: 'Slot sudah terisi' }, { status: 409 })
    }
    console.error('[POST /api/reservations]', err)
    return NextResponse.json({ success: false, error: 'Gagal membuat reservasi' }, { status: 500 })
  }
}
