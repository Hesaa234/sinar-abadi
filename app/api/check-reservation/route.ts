import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'

// GET /api/check-reservation?phone=08123456789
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

    return NextResponse.json({ success: true, data: data || [] })
  } catch (err) {
    console.error('[GET /api/check-reservation]', err)
    return NextResponse.json({ success: false, error: 'Gagal mengambil data' }, { status: 500 })
  }
}
