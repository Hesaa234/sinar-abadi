import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import { getAdminFromCookies } from '@/lib/auth'
import { getSpreadsheetUrl } from '@/lib/sheets'

// GET /api/admin/dashboard?date=2024-07-15  -> today summary + calendar month
// GET /api/admin/dashboard?year=2024&month=7 -> calendar data for month
export async function GET(req: NextRequest) {
  const isAdmin = await getAdminFromCookies()
  if (!isAdmin) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(req.url)
  const date = searchParams.get('date')
  const year = searchParams.get('year')
  const month = searchParams.get('month')

  const supabase = createServiceClient()

  try {
    // Today summary
    if (date) {
      const { data, error } = await supabase
        .from('reservations')
        .select('*')
        .eq('date', date)
        .eq('status', 'booked')
        .order('session_time')

      if (error) throw error

      return NextResponse.json({
        success: true,
        data: {
          reservations: data || [],
          total: (data || []).length,
          spreadsheetUrl: getSpreadsheetUrl(),
        }
      })
    }

    // Calendar month view: count reservations per day
    if (year && month) {
      const startDate = `${year}-${String(month).padStart(2, '0')}-01`
      const endDate = new Date(parseInt(year), parseInt(month), 0)
        .toISOString().slice(0, 10)

      const { data, error } = await supabase
        .from('reservations')
        .select('date, id')
        .eq('status', 'booked')
        .gte('date', startDate)
        .lte('date', endDate)

      if (error) throw error

      // Count per day
      const countMap: Record<string, number> = {}
      for (const row of data || []) {
        countMap[row.date] = (countMap[row.date] || 0) + 1
      }

      return NextResponse.json({ success: true, data: countMap })
    }

    return NextResponse.json({ success: false, error: 'Parameter tidak valid' }, { status: 400 })
  } catch (err) {
    console.error('[GET /api/admin/dashboard]', err)
    return NextResponse.json({ success: false, error: 'Gagal mengambil data' }, { status: 500 })
  }
}
