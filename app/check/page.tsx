'use client'
import { useState, useEffect, useCallback } from 'react'
import Navbar from '@/components/Navbar'
import { Reservation, SESSIONS, SLOTS_PER_SESSION } from '@/types'
import { format } from 'date-fns'
import { id as localeId } from 'date-fns/locale'
import { Phone, Search, Calendar, Clock, MapPin, ChevronRight, CalendarCheck } from 'lucide-react'
import Link from 'next/link'

type SessionMap = Record<string, Record<number, { name: string; phone: string } | null>>

function toDateInput(d: Date) {
  return format(d, 'yyyy-MM-dd')
}

export default function CheckPage() {
  const [phone, setPhone] = useState('')
  const [hasSearched, setHasSearched] = useState(false)
  const [results, setResults] = useState<Reservation[]>([])
  const [searching, setSearching] = useState(false)
  const [searchError, setSearchError] = useState('')

  // Default slot view (today)
  const [todaySlots, setTodaySlots] = useState<SessionMap>({})
  const [todayLoading, setTodayLoading] = useState(false)
  const today = toDateInput(new Date())
  const todayLabel = format(new Date(), 'EEEE, dd MMMM yyyy', { locale: localeId })

  const fetchTodaySlots = useCallback(async () => {
    setTodayLoading(true)
    try {
      const res = await fetch(`/api/reservations?date=${today}`)
      const json = await res.json()
      if (json.success) setTodaySlots(json.data)
    } finally {
      setTodayLoading(false)
    }
  }, [today])

  useEffect(() => { fetchTodaySlots() }, [fetchTodaySlots])

  async function handleSearch() {
    if (!phone.trim()) { setSearchError('Masukkan nomor telepon'); return }
    setSearching(true)
    setSearchError('')
    try {
      const res = await fetch(`/api/check-reservation?phone=${encodeURIComponent(phone.trim())}`)
      const json = await res.json()
      if (json.success) {
        setResults(json.data)
        setHasSearched(true)
      } else {
        setSearchError(json.error || 'Gagal mencari data')
      }
    } catch {
      setSearchError('Terjadi kesalahan')
    } finally {
      setSearching(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#0a0a0f]">
      <Navbar />

      <div className="max-w-3xl mx-auto px-4 pt-24 pb-16">
        {/* Header */}
        <div className="mb-10">
          <p className="text-primary/60 text-xs font-body tracking-widest uppercase mb-2">Cek Status</p>
          <h1 className="font-display text-4xl md:text-5xl font-300 text-white/90">
            Sudah <span className="text-gold-gradient font-600">reservasi?</span>
          </h1>
          <p className="text-white/40 font-body text-sm mt-3">Masukkan nomor telepon untuk melihat detail reservasi Anda</p>
        </div>

        {/* Search box */}
        <div className="bg-[#12121a] border border-white/5 rounded-2xl p-6 mb-8">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="tel"
                value={phone}
                onChange={e => { setPhone(e.target.value); setSearchError('') }}
                onKeyDown={e => e.key === 'Enter' && handleSearch()}
                placeholder="08xxxxxxxxxx"
                className="w-full bg-[#1a1a28] border border-white/10 text-white font-body text-sm rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-primary/50 transition-colors placeholder-white/20"
              />
            </div>
            <button
              onClick={handleSearch}
              disabled={searching}
              className="flex items-center gap-2 px-5 py-3 bg-primary-500 hover:bg-primary-400 disabled:opacity-50 text-black font-body font-500 text-sm rounded-xl transition-all"
            >
              {searching ? '...' : <><Search size={16} /> Cek</>}
            </button>
          </div>
          {searchError && (
            <p className="mt-3 text-red-400 text-xs font-body">{searchError}</p>
          )}
        </div>

        {/* Results */}
        {hasSearched && (
          <div className="mb-10">
            {results.length === 0 ? (
              <div className="bg-[#12121a] border border-white/5 rounded-2xl p-8 text-center">
                <CalendarCheck className="w-12 h-12 text-white/20 mx-auto mb-3" />
                <p className="text-white/60 font-body text-sm mb-1">Tidak ditemukan reservasi aktif</p>
                <p className="text-white/30 font-body text-xs mb-5">untuk nomor {phone}</p>
                <Link
                  href="/reservasi"
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary-500 hover:bg-primary-400 text-black font-body font-500 text-sm rounded-xl transition-all"
                >
                  Buat Reservasi <ChevronRight size={16} />
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                <h2 className="text-white/60 font-body text-sm mb-4">
                  Ditemukan <span className="text-primary-400 font-500">{results.length}</span> reservasi
                </h2>
                {results.map(r => (
                  <div key={r.id} className="bg-[#12121a] border border-white/5 hover:border-primary-500/20 rounded-2xl p-5 transition-all">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="text-white font-body font-500 text-sm">{r.name}</p>
                        <div className="inline-flex items-center gap-1.5 mt-1 px-2 py-0.5 bg-green-500/10 border border-green-500/20 rounded-full">
                          <div className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                          <span className="text-green-400 text-xs font-body">Aktif</span>
                        </div>
                      </div>
                      <span className="text-xs text-white/30 font-body"># {r.id.slice(0, 8)}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { icon: <Calendar size={13} />, value: format(new Date(r.date + 'T00:00:00'), 'EEEE, dd MMM yyyy', { locale: localeId }) },
                        { icon: <Clock size={13} />, value: r.session_time.slice(0, 5) + ' WIB · Slot ' + r.slot_number },
                        { icon: <Phone size={13} />, value: r.phone },
                        { icon: <MapPin size={13} />, value: r.address },
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-white/50 font-body">
                          <span className="text-white/30 mt-0.5 shrink-0">{item.icon}</span>
                          <span>{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Belum search: tampilkan slot hari ini */}
        {!hasSearched && (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Calendar className="w-4 h-4 text-primary-400" />
              <div>
                <p className="text-white/70 font-body text-sm font-500">Ketersediaan Slot Hari Ini</p>
                <p className="text-white/30 font-body text-xs">{todayLabel}</p>
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-5 mb-4">
              {[
                { cls: 'seat-empty', label: 'Tersedia' },
                { cls: 'seat-booked', label: 'Terisi' },
              ].map(l => (
                <div key={l.label} className="flex items-center gap-2 text-xs font-body text-white/50">
                  <div className={`seat w-4 h-4 rounded ${l.cls}`} />
                  {l.label}
                </div>
              ))}
            </div>

            {todayLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="bg-[#12121a] rounded-2xl p-5 animate-pulse h-20" />
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                {SESSIONS.map((session, idx) => {
                  const slots = todaySlots[session] || {}
                  const booked = Object.values(slots).filter(v => v !== null).length
                  return (
                    <div key={session} className="bg-[#12121a] border border-white/5 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="text-primary-400/60 text-xs font-body">{idx + 1}</span>
                          <span className="text-white/70 font-body text-sm font-500">{session} WIB</span>
                        </div>
                        <span className="text-xs text-white/30 font-body">{booked}/{SLOTS_PER_SESSION}</span>
                      </div>
                      <div className="flex gap-1.5 flex-wrap">
                        {Array.from({ length: SLOTS_PER_SESSION }, (_, i) => i + 1).map(slot => {
                          const isBooked = slots[slot] !== null && slots[slot] !== undefined
                          return (
                            <div
                              key={slot}
                              className={`seat w-8 h-8 rounded-md text-xs font-body flex items-center justify-center pointer-events-none ${isBooked ? 'seat-booked' : 'seat-empty'}`}
                            >
                              {slot}
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            <div className="mt-6 text-center">
              <Link
                href="/reservasi"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-black font-body font-500 text-sm rounded-xl hover:from-primary-400 hover:to-primary-500 transition-all"
              >
                Buat Reservasi <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
