'use client'
import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { Reservation } from '@/types'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay, isSameMonth, isToday, addMonths, subMonths } from 'date-fns'
import { id as localeId } from 'date-fns/locale'
import * as XLSX from 'xlsx'
import {
  Zap, Home, LogOut, ChevronLeft, ChevronRight, X,
  Calendar, Users, ExternalLink, Clock, Phone, MapPin, User
} from 'lucide-react'

type DayMap = Record<string, number>
type DayDetail = {
  reservations: Reservation[]
  total: number
  spreadsheetUrl: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [calMonth, setCalMonth] = useState(new Date())
  const [dayMap, setDayMap] = useState<DayMap>({})
  const [calLoading, setCalLoading] = useState(false)

  // Today summary
  const [todaySummary, setTodaySummary] = useState<DayDetail | null>(null)
  const [todayLoading, setTodayLoading] = useState(false)
  const todayStr = format(new Date(), 'yyyy-MM-dd')
  const handleDownloadExcel = (reservations: Reservation[], label: string) => {
  const data = reservations.map((r) => ({
    'Slot': r.slot_number,
    'Nama': r.name,
    'Sesi': r.session_time.slice(0, 5) + ' WIB',
    'Telepon': r.phone,
    'Alamat': r.address,
  }))

  const worksheet = XLSX.utils.json_to_sheet(data)
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Reservasi')
  XLSX.writeFile(workbook, `reservasi-${label}.xlsx`)
}


  // Day detail popup
  const [detailDate, setDetailDate] = useState<string | null>(null)
  const [detail, setDetail] = useState<DayDetail | null>(null)
  const [detailLoading, setDetailLoading] = useState(false)
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null)

  // Fetch calendar month data
  const fetchCalendar = useCallback(async (month: Date) => {
    setCalLoading(true)
    try {
      const y = month.getFullYear()
      const m = month.getMonth() + 1
      const res = await fetch(`/api/admin/dashboard?year=${y}&month=${m}`)
      const json = await res.json()
      if (json.success) setDayMap(json.data)
    } catch (e) { console.error(e) }
    finally { setCalLoading(false) }
  }, [])

  // Fetch today summary
  const fetchToday = useCallback(async () => {
    setTodayLoading(true)
    try {
      const res = await fetch(`/api/admin/dashboard?date=${todayStr}`)
      const json = await res.json()
      if (json.success) setTodaySummary(json.data)
    } catch (e) { console.error(e) }
    finally { setTodayLoading(false) }
  }, [todayStr])

  useEffect(() => { fetchCalendar(calMonth) }, [calMonth, fetchCalendar])
  useEffect(() => { fetchToday() }, [fetchToday])

  async function handleDayClick(dateStr: string) {
    setDetailDate(dateStr)
    setDetail(null)
    setSelectedReservation(null)
    setDetailLoading(true)
    try {
      const res = await fetch(`/api/admin/dashboard?date=${dateStr}`)
      const json = await res.json()
      if (json.success) setDetail(json.data)
    } catch (e) { console.error(e) }
    finally { setDetailLoading(false) }
  }

  async function handleLogout() {
    await fetch('/api/admin', { method: 'DELETE' })
    router.push('/admin/login')
  }

  // Build calendar days
  const monthStart = startOfMonth(calMonth)
  const monthEnd = endOfMonth(calMonth)
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd })
  const startDow = getDay(monthStart) // 0=Sun
  const weekDays = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']

  const detailDateObj = detailDate ? new Date(detailDate + 'T00:00:00') : null

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex">
      {/* ─── SIDEBAR ──────────────────────────── */}
      <aside className="w-56 bg-[#0d0d15] border-r border-white/5 flex flex-col fixed h-full z-20">
        {/* Logo */}
        <div className="p-5 border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
              <Zap className="w-4 h-4 text-black" fill="black" />
            </div>
            <div>
              <p className="font-display text-sm font-600 text-gold-gradient">Sinar Abadi</p>
              <p className="text-xs text-white/30 font-body">Admin</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 bg-primary-500/10 text-primary-400 rounded-xl text-sm font-body font-500">
            <Home size={16} /> Home
          </button>
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-white/5">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 text-white/40 hover:text-red-400 hover:bg-red-500/10 rounded-xl text-sm font-body transition-all"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      {/* ─── MAIN ─────────────────────────────── */}
      <main className="flex-1 ml-56 p-6 lg:p-8">
        <div className="max-w-5xl mx-auto space-y-8">

          {/* ── SECTION 1: Today Summary ── */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-primary-500/60 text-xs font-body tracking-widest uppercase">Ringkasan</p>
                <h2 className="font-display text-2xl font-600 text-white">
                  Hari Ini &mdash; {format(new Date(), 'EEEE, dd MMMM yyyy', { locale: localeId })}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              {/* Stat cards */}
              <div className="bg-[#12121a] border border-white/5 rounded-2xl p-5 col-span-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-primary-500/10 flex items-center justify-center">
                    <Users className="w-4 h-4 text-primary-400" />
                  </div>
                  <p className="text-white/50 text-xs font-body">Total Reservasi</p>
                </div>
                <p className="font-display text-4xl font-600 text-white">
                  {todayLoading ? '—' : todaySummary?.total ?? 0}
                </p>
              </div>

              {/* Spreadsheet link */}
              <div className="bg-[#12121a] border border-white/5 rounded-2xl p-5 col-span-2 flex items-center justify-between">
                <div>
                  <p className="text-white/50 text-xs font-body mb-1">Download Data</p>
                  <p className="text-white/80 text-sm font-body">Unduh semua data reservasi dalam format Excel</p>
                </div>
                      {todaySummary && todaySummary.reservations.length > 0 && (
                       <button
                      onClick={() => handleDownloadExcel(todaySummary.reservations, todayStr)}
                         className="flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-body rounded-xl hover:bg-blue-500/20 transition-all shrink-0 ml-4"
                        >
                       <ExternalLink size={14} /> Download Excel
                      </button>
                    )}
              </div>
            </div>

            {/* Today reservations list */}
            {!todayLoading && todaySummary && todaySummary.reservations.length > 0 && (
              <div className="bg-[#12121a] border border-white/5 rounded-2xl p-5">
                <p className="text-white/50 text-xs font-body mb-4 uppercase tracking-wider">Daftar Reservasi Hari Ini</p>
                <div className="space-y-2">
                  {todaySummary.reservations.map(r => (
                    <button
                      key={r.id}
                      onClick={() => setSelectedReservation(r)}
                      className="w-full flex items-center justify-between p-3 bg-[#1a1a28] hover:bg-[#242436] border border-white/5 rounded-xl transition-all text-left group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-400 font-body text-xs font-500">
                          {r.slot_number}
                        </div>
                        <div>
                          <p className="text-white/80 text-sm font-body font-500">{r.name}</p>
                          <p className="text-white/30 text-xs font-body">{r.session_time.slice(0, 5)} WIB</p>
                        </div>
                      </div>
                      <ChevronRight size={14} className="text-white/20 group-hover:text-primary-400 transition-colors" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* ── SECTION 2: Calendar ── */}
          <section>
            <div className="bg-[#12121a] border border-white/5 rounded-2xl overflow-hidden">
              {/* Calendar header */}
              <div className="flex items-center justify-between p-5 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-primary-400" />
                  <h3 className="font-display text-xl font-600 text-white">
                    {format(calMonth, 'MMMM yyyy', { locale: localeId })}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCalMonth(m => subMonths(m, 1))}
                    className="w-8 h-8 rounded-lg bg-[#1a1a28] flex items-center justify-center text-white/50 hover:text-white hover:bg-[#242436] transition-all"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={() => setCalMonth(new Date())}
                    className="px-3 py-1.5 text-xs font-body text-white/50 hover:text-white bg-[#1a1a28] hover:bg-[#242436] rounded-lg transition-all"
                  >
                    Hari ini
                  </button>
                  <button
                    onClick={() => setCalMonth(m => addMonths(m, 1))}
                    className="w-8 h-8 rounded-lg bg-[#1a1a28] flex items-center justify-center text-white/50 hover:text-white hover:bg-[#242436] transition-all"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              {/* Day of week headers */}
              <div className="grid grid-cols-7 border-b border-white/5">
                {weekDays.map(d => (
                  <div key={d} className="py-2 text-center text-xs text-white/30 font-body font-500">
                    {d}
                  </div>
                ))}
              </div>

              {/* Calendar grid */}
              <div className={`grid grid-cols-7 ${calLoading ? 'opacity-50' : ''}`}>
                {/* Empty cells before month start */}
                {Array.from({ length: startDow }).map((_, i) => (
                  <div key={`empty-${i}`} className="h-16 border-b border-r border-white/3" />
                ))}

                {days.map(day => {
                  const dateStr = format(day, 'yyyy-MM-dd')
                  const count = dayMap[dateStr] || 0
                  const isCurrentMonth = isSameMonth(day, calMonth)
                  const todayDay = isToday(day)
                  const dayNum = day.getDay()
                  const isLastCol = dayNum === 6

                  return (
                    <button
                      key={dateStr}
                      onClick={() => handleDayClick(dateStr)}
                      className={`h-16 border-b border-white/3 ${!isLastCol ? 'border-r' : ''} p-2 text-left group hover:bg-[#1a1a28] transition-all relative ${
                        !isCurrentMonth ? 'opacity-30' : ''
                      }`}
                    >
                      {/* Date number */}
                      <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-body font-500 ${
                        todayDay
                          ? 'bg-primary-500 text-black'
                          : 'text-white/60 group-hover:text-white'
                      }`}>
                        {day.getDate()}
                      </span>

                      {/* Reservation count badge */}
                      {count > 0 && (
                        <div className="mt-0.5">
                          <span className="text-[10px] font-body font-500 text-primary-400 bg-primary-500/10 px-1.5 py-0.5 rounded-full">
                            {count}
                          </span>
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* ─── DAY DETAIL POPUP ─────────────────── */}
      {detailDate && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => { setDetailDate(null); setSelectedReservation(null) }} />
          <div className="relative h-full w-full max-w-sm bg-[#0d0d15] border-l border-white/5 shadow-2xl overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-[#0d0d15] border-b border-white/5 p-5 flex items-start justify-between">
              <div>
                <p className="text-primary-500/60 text-xs font-body uppercase tracking-wider mb-1">Detail Hari</p>
                <p className="font-display text-xl font-600 text-white">
                  {detailDateObj && format(detailDateObj, 'EEEE', { locale: localeId })}
                </p>
                <p className="text-white/50 font-body text-sm">
                  {detailDateObj && format(detailDateObj, 'dd MMMM yyyy', { locale: localeId })}
                </p>
              </div>
              <button
                onClick={() => { setDetailDate(null); setSelectedReservation(null) }}
                className="text-white/30 hover:text-white transition-colors mt-1"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-5">
              {detailLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-16 bg-[#1a1a28] rounded-xl animate-pulse" />
                  ))}
                </div>
              ) : detail && detail.reservations.length === 0 ? (
                <div className="text-center py-12">
                  <Calendar className="w-10 h-10 text-white/15 mx-auto mb-3" />
                  <p className="text-white/40 text-sm font-body">Tidak ada reservasi</p>
                </div>
              ) : detail ? (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-white/50 text-xs font-body">{detail.total} reservasi</span>
                    <button
                      onClick={() => handleDownloadExcel(detail.reservations, detailDate!)}
                         className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 font-body"
                        >
                        <ExternalLink size={12} /> Download Excel
                    </button>
                  </div>

                  {/* Reservation list */}
                  {!selectedReservation ? (
                    <div className="space-y-2">
                      {detail.reservations.map(r => (
                        <button
                          key={r.id}
                          onClick={() => setSelectedReservation(r)}
                          className="w-full flex items-center justify-between p-4 bg-[#1a1a28] hover:bg-[#242436] border border-white/5 rounded-xl transition-all text-left group"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400 font-body text-sm font-500">
                              {r.slot_number}
                            </div>
                            <div>
                              <p className="text-white/80 text-sm font-body font-500">{r.name}</p>
                              <p className="text-white/30 text-xs font-body">{r.session_time.slice(0, 5)} WIB</p>
                            </div>
                          </div>
                          <ChevronRight size={14} className="text-white/20 group-hover:text-primary-400 transition-colors" />
                        </button>
                      ))}
                    </div>
                  ) : (
                    /* Single reservation detail */
                    <div>
                      <button
                        onClick={() => setSelectedReservation(null)}
                        className="flex items-center gap-1.5 text-white/40 hover:text-white text-xs font-body mb-4 transition-colors"
                      >
                        <ChevronLeft size={14} /> Kembali
                      </button>
                      <div className="bg-[#1a1a28] rounded-2xl p-5 space-y-4 border border-white/5">
                        <div className="flex items-center gap-3 pb-3 border-b border-white/5">
                          <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400 font-body text-lg font-600">
                            {selectedReservation.slot_number}
                          </div>
                          <div>
                            <p className="text-white font-body font-500">{selectedReservation.name}</p>
                            <p className="text-white/40 text-xs font-body">Slot {selectedReservation.slot_number}</p>
                          </div>
                        </div>
                        {[
                          { icon: <Clock size={14} />, label: 'Sesi', value: selectedReservation.session_time.slice(0, 5) + ' WIB' },
                          { icon: <Phone size={14} />, label: 'Telepon', value: selectedReservation.phone },
                          { icon: <MapPin size={14} />, label: 'Alamat', value: selectedReservation.address },
                          { icon: <User size={14} />, label: 'ID', value: selectedReservation.id.slice(0, 12) + '...' },
                        ].map(item => (
                          <div key={item.label} className="flex items-start gap-3">
                            <span className="text-white/30 mt-0.5 shrink-0">{item.icon}</span>
                            <div>
                              <p className="text-white/30 text-xs font-body">{item.label}</p>
                              <p className="text-white/80 text-sm font-body">{item.value}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : null}
            </div>
          </div>
        </div>
      )}

      {/* ─── STANDALONE RESERVATION DETAIL (from today list) ── */}
      {selectedReservation && !detailDate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setSelectedReservation(null)} />
          <div className="relative bg-[#12121a] border border-white/10 rounded-2xl w-full max-w-sm shadow-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-lg font-600 text-white">Detail Reservasi</h3>
              <button onClick={() => setSelectedReservation(null)} className="text-white/30 hover:text-white">
                <X size={18} />
              </button>
            </div>
            <div className="space-y-4 bg-[#1a1a28] rounded-xl p-4 border border-white/5">
              {[
                { icon: <User size={14} />, label: 'Nama', value: selectedReservation.name },
                { icon: <Clock size={14} />, label: 'Sesi', value: selectedReservation.session_time.slice(0, 5) + ' WIB · Slot ' + selectedReservation.slot_number },
                { icon: <Phone size={14} />, label: 'Telepon', value: selectedReservation.phone },
                { icon: <MapPin size={14} />, label: 'Alamat', value: selectedReservation.address },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-3">
                  <span className="text-white/30 mt-0.5 shrink-0">{item.icon}</span>
                  <div>
                    <p className="text-white/30 text-xs font-body">{item.label}</p>
                    <p className="text-white/80 text-sm font-body">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
