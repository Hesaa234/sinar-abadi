'use client'
import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import { SESSIONS, Reservation } from '@/types'
import { format, addDays } from 'date-fns'
import { id as localeId } from 'date-fns/locale'
import { X, User, Phone, MapPin, CheckCircle, ChevronRight, Calendar, Clock } from 'lucide-react'

// sessionMap: Record<sessionTime, { name, phone } | null>
type SessionMap = Record<string, { name: string; phone: string } | null>

function toDateInput(d: Date): string {
  return format(d, 'yyyy-MM-dd')
}

export default function ReservasiPage() {
  const router = useRouter()
  const [selectedDate, setSelectedDate] = useState<string>(toDateInput(new Date()))
  const [sessionMap, setSessionMap] = useState<SessionMap>({})
  const [loading, setLoading] = useState(false)

  const [selectedSession, setSelectedSession] = useState<string | null>(null)

  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ name: '', phone: '', address: '' })
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')

  const [showSuccess, setShowSuccess] = useState(false)
  const [successData, setSuccessData] = useState<Reservation | null>(null)

  const fetchSlots = useCallback(async (date: string) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/reservations?date=${date}`)
      const json = await res.json()
      if (json.success) {
        // API returns Record<session, Record<slot, data|null>>
        // Flatten to Record<session, data|null> — slot 1 is the only slot per session
        const raw: Record<string, Record<number, { name: string; phone: string } | null>> = json.data
        const normalized: SessionMap = {}
        for (const session of Object.keys(raw)) {
          const slotData = raw[session]?.[1]  // slot_number is always 1
          normalized[session] = slotData ?? null
        }
        setSessionMap(normalized)
      }
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchSlots(selectedDate) }, [selectedDate, fetchSlots])

  function handleSessionClick(session: string) {
    const isBooked = sessionMap[session] !== null && sessionMap[session] !== undefined
    if (isBooked) return
    setSelectedSession(session)
    setShowForm(true)
    setFormError('')
    setFormData({ name: '', phone: '', address: '' })
  }

  async function handleSubmit() {
    if (!formData.name.trim() || !formData.phone.trim() || !formData.address.trim()) {
      setFormError('Semua field harus diisi')
      return
    }
    if (!/^[0-9+\-\s]{8,15}$/.test(formData.phone)) {
      setFormError('Nomor telepon tidak valid')
      return
    }
    setSubmitting(true)
    setFormError('')
    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: selectedDate,
          session_time: selectedSession + ':00',
          slot_number: 1,
          ...formData,
        }),
      })
      const json = await res.json()
      if (json.success) {
        setShowForm(false)
        setSuccessData(json.data)
        setShowSuccess(true)
        fetchSlots(selectedDate)
      } else {
        setFormError(json.error || 'Gagal membuat reservasi')
      }
    } catch {
      setFormError('Terjadi kesalahan, coba lagi')
    } finally {
      setSubmitting(false)
    }
  }

  const dateObj = new Date(selectedDate + 'T00:00:00')
  const dayName = format(dateObj, 'EEEE', { locale: localeId })
  const formattedDate = format(dateObj, 'dd MMMM yyyy', { locale: localeId })

  // Quick date shortcuts
  const quickDates = Array.from({ length: 5 }, (_, i) => addDays(new Date(), i))

  return (
    <main className="min-h-screen bg-[#0a0a0f]">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 pt-24 pb-16">
        {/* Header */}
        <div className="mb-10">
          <p className="text-amber-500/60 text-xs font-body tracking-widest uppercase mb-2">Langkah 1</p>
          <h1 className="font-display text-4xl md:text-5xl font-300 text-white/90">
            Mau reservasi <span className="text-gold-gradient font-600">kapan?</span>
          </h1>
        </div>

        {/* Date Picker */}
        <div className="bg-[#12121a] border border-white/5 rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-5">
            <Calendar className="w-5 h-5 text-amber-400" />
            <h2 className="font-body text-white/80 font-500">Pilih Tanggal</h2>
          </div>

          {/* Quick select */}
          <div className="flex gap-2 flex-wrap mb-4">
            {quickDates.map((d, i) => {
              const val = toDateInput(d)
              const isSelected = val === selectedDate
              return (
                <button
                  key={val}
                  onClick={() => setSelectedDate(val)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-body transition-all ${
                    isSelected
                      ? 'bg-amber-500 text-black font-500'
                      : 'bg-[#1a1a28] text-white/50 hover:text-white hover:bg-[#242436] border border-white/5'
                  }`}
                >
                  {i === 0 ? 'Hari ini' : i === 1 ? 'Besok' : format(d, 'EEE dd/MM', { locale: localeId })}
                </button>
              )
            })}
          </div>

          <input
            type="date"
            value={selectedDate}
            min={toDateInput(new Date())}
            onChange={e => setSelectedDate(e.target.value)}
            className="bg-[#1a1a28] border border-white/10 text-white font-body text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:border-amber-500/50 transition-colors"
          />

          <div className="mt-3 flex items-center gap-2 text-amber-400/70">
            <Clock className="w-4 h-4" />
            <span className="text-sm font-body">{dayName}, {formattedDate}</span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-6 mb-6 px-1">
          <div className="flex items-center gap-2 text-xs font-body text-white/50">
            <div className="w-5 h-5 rounded seat seat-empty" />
            <span>Tersedia</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-body text-white/50">
            <div className="w-5 h-5 rounded bg-red-600/80" />
            <span>Terisi</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-body text-white/50">
            <div className="w-5 h-5 rounded seat seat-selected" />
            <span>Dipilih</span>
          </div>
        </div>

        {/* Session Grid */}
        <div className="bg-[#12121a] border border-white/5 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <Clock className="w-5 h-5 text-amber-400" />
            <h2 className="font-body text-white/80 font-500">Pilih Sesi</h2>
            <span className="text-xs font-body text-white/30 ml-1">18:00 – 21:00 WIB</span>
          </div>

          {loading ? (
            <div className="grid grid-cols-4 gap-3">
              {Array.from({ length: 13 }).map((_, i) => (
                <div key={i} className="h-16 rounded-xl bg-white/5 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-3">
              {SESSIONS.map((session, idx) => {
                const isBooked = sessionMap[session] !== null && sessionMap[session] !== undefined
                const isSelected = selectedSession === session

                return (
                  <button
                    key={session}
                    onClick={() => handleSessionClick(session)}
                    disabled={isBooked}
                    title={isBooked ? `Terisi: ${sessionMap[session]?.name}` : `Sesi ${idx + 1} – ${session} WIB`}
                    className={`
                      relative flex flex-col items-center justify-center
                      h-16 rounded-xl text-xs font-body font-500
                      transition-all duration-150
                      ${isSelected
                        ? 'seat-selected ring-2 ring-amber-400'
                        : isBooked
                          ? 'bg-red-600/80 text-white/60 cursor-not-allowed'
                          : 'seat-empty hover:border-amber-500/40 hover:text-white'
                      }
                    `}
                  >
                    <span className="text-[10px] font-body text-current opacity-50 mb-0.5">Sesi {idx + 1}</span>
                    <span className="text-sm font-500">{session}</span>
                    {isBooked && (
                      <span className="text-[9px] opacity-60 mt-0.5">Terisi</span>
                    )}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* ─── FORM POPUP ─────────────────────────── */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowForm(false)} />
          <div className="relative bg-[#12121a] border border-white/10 rounded-2xl w-full max-w-md shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <div>
                <h2 className="font-display text-xl font-600 text-white">Detail Reservasi</h2>
                <p className="text-xs text-amber-400 font-body mt-0.5">
                  {dayName}, {formattedDate} · Sesi {selectedSession} WIB
                </p>
              </div>
              <button onClick={() => setShowForm(false)} className="text-white/40 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Form */}
            <div className="p-6 space-y-4">
              {[
                { key: 'name', label: 'Nama Lengkap', placeholder: 'Masukkan nama lengkap', icon: <User size={15} />, type: 'text' },
                { key: 'phone', label: 'Nomor Telepon', placeholder: '08xxxxxxxxxx', icon: <Phone size={15} />, type: 'tel' },
                { key: 'address', label: 'Alamat', placeholder: 'Masukkan alamat lengkap', icon: <MapPin size={15} />, type: 'text' },
              ].map(field => (
                <div key={field.key}>
                  <label className="text-xs text-white/50 font-body mb-1.5 block">{field.label}</label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30">{field.icon}</div>
                    {field.key === 'address' ? (
                      <textarea
                        value={formData[field.key as keyof typeof formData]}
                        onChange={e => setFormData(p => ({ ...p, [field.key]: e.target.value }))}
                        placeholder={field.placeholder}
                        rows={2}
                        className="w-full bg-[#1a1a28] border border-white/10 text-white font-body text-sm rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-amber-500/50 resize-none transition-colors placeholder-white/20"
                      />
                    ) : (
                      <input
                        type={field.type}
                        value={formData[field.key as keyof typeof formData]}
                        onChange={e => setFormData(p => ({ ...p, [field.key]: e.target.value }))}
                        placeholder={field.placeholder}
                        className="w-full bg-[#1a1a28] border border-white/10 text-white font-body text-sm rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-amber-500/50 transition-colors placeholder-white/20"
                      />
                    )}
                  </div>
                </div>
              ))}

              {formError && (
                <p className="text-red-400 text-xs font-body bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                  {formError}
                </p>
              )}

              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-body font-500 text-sm rounded-xl hover:from-amber-400 hover:to-amber-500 disabled:opacity-50 transition-all"
              >
                {submitting ? 'Memproses...' : (
                  <>Konfirmasi Reservasi <ChevronRight size={16} /></>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── SUCCESS POPUP ──────────────────────── */}
      {showSuccess && successData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
          <div className="relative bg-[#12121a] border border-green-500/20 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
            {/* Green top bar */}
            <div className="h-1 bg-gradient-to-r from-green-400 to-emerald-500" />

            <div className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-400" />
              </div>
              <h2 className="font-display text-2xl font-600 text-white mb-1">Reservasi Berhasil!</h2>
              <p className="text-white/50 text-sm font-body mb-6">Berikut detail reservasi Anda</p>

              <div className="bg-[#1a1a28] rounded-xl p-5 text-left space-y-3 mb-6">
                {[
                  { label: 'Nama', value: successData.name },
                  { label: 'Telepon', value: successData.phone },
                  { label: 'Tanggal', value: format(new Date(successData.date + 'T00:00:00'), 'EEEE, dd MMMM yyyy', { locale: localeId }) },
                  { label: 'Sesi', value: successData.session_time.slice(0, 5) + ' WIB' },
                  { label: 'Alamat', value: successData.address },
                ].map(item => (
                  <div key={item.label} className="flex justify-between gap-4">
                    <span className="text-xs text-white/40 font-body shrink-0">{item.label}</span>
                    <span className="text-xs text-white/80 font-body text-right">{item.value}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => { setShowSuccess(false); router.push('/') }}
                className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-body font-500 text-sm rounded-xl hover:from-amber-400 hover:to-amber-500 transition-all"
              >
                Kembali ke Beranda
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}