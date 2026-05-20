import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const phone = searchParams.get('phone')

  if (!phone) {
    return NextResponse.json({ success: false, error: 'Nomor telepon diperlukan' }, { status: 400 })
  }

  try {
    const supabase = createServiceClient()
    const { data, error } = await supabase
      .from('reservations')
      .select('*')
      .eq('phone', phone)
      .eq('status', 'booked')
      .order('date', { ascending: false })

    if (error) throw error

    if (!data || data.length === 0) {
      return NextResponse.json({ success: false, error: 'Nomor telepon tidak ditemukan' }, { status: 404 })
    }

    return NextResponse.json({ success: true, data })
  } catch (err) {
    console.error('[GET /api/reservations/check]', err)
    return NextResponse.json({ success: false, error: 'Gagal mengambil data' }, { status: 500 })
  }
}