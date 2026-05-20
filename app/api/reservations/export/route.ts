import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import { getAdminFromCookies } from '@/lib/auth'
import * as XLSX from 'xlsx'
import { format } from 'date-fns'
import { id as localeId } from 'date-fns/locale'

export async function GET(req: NextRequest) {
  const isAdmin = await getAdminFromCookies()
  if (!isAdmin) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(req.url)
  const month = searchParams.get('month') // format: "2025-05"

  try {
    const supabase = createServiceClient()
    let query = supabase
      .from('reservations')
      .select('*')
      .eq('status', 'booked')
      .order('date')
      .order('session_time')

    if (month) {
      query = query
        .gte('date', `${month}-01`)
        .lte('date', `${month}-31`)
    }

    const { data, error } = await query
    if (error) throw error

    const rows = (data || []).map(r => ({
      'ID': r.id,
      'Tanggal': format(new Date(r.date + 'T00:00:00'), 'dd/MM/yyyy'),
      'Hari': format(new Date(r.date + 'T00:00:00'), 'EEEE', { locale: localeId }),
      'Sesi': r.session_time.slice(0, 5) + ' WIB',
      'Nama': r.name,
      'No. Telepon': r.phone,
      'Alamat': r.address,
      'Status': r.status,
      'Dibuat': format(new Date(r.created_at), 'dd/MM/yyyy HH:mm'),
    }))

    const ws = XLSX.utils.json_to_sheet(rows)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, month || 'Semua')
    const buf = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' })
    const filename = `reservasi-${month || 'semua'}.xlsx`

    return new NextResponse(buf, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="${filename}"`,
      }
    })
  } catch (err) {
    console.error('[GET /api/reservations/export]', err)
    return NextResponse.json({ success: false, error: 'Gagal export data' }, { status: 500 })
  }
}