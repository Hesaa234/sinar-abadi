'use client'
import { useState } from 'react'
import Navbar from '@/components/Navbar'
import { Reservation } from '@/types'
import { format } from 'date-fns'
import { id as localeId } from 'date-fns/locale'
import { Phone, Search, CheckCircle, AlertCircle, Calendar, Clock, MapPin, User } from 'lucide-react'

export default function CekReservasiPage() {
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [results, setResults] = useState<Reservation[] | null>(null)

  async function handleCek() {
    if (!phone.trim()) {
      setError('Masukkan nomor telepon')
      return
    }
    if (!/^[0-9+\-\s]{8,15}$/.test(phone)) {
      setError('Nomor telepon tidak valid')
      return
    }

    setLoading(true)
    setError('')
    setResults(null)

    try {
      const res = await fetch(`/api/reservations/check?phone=${encodeURIComponent(phone.trim())}`)
      const json = await res.json()

      if (json.success) {
        setResults(json.data)
      } else {
        setError(json.error || 'Nomor tidak ditemukan')
      }
    } catch {
      setError('Terjadi kesalahan, coba lagi')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#0a0a0f]">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 pt-32 pb-16">
        {/* Header */}
        <div className="mb-10">
          <p className="text-primary/60 text-xs font-body tracking-widest uppercase mb-2">Cek Reservasi</p>
          <h1 className="font-display text-4xl md:text-5xl font-300 text-white/90">
            Lihat bukti <span className="text-primary font-600">reservasi</span>
          </h1>
          <p className="text-white/40 text-sm font-body mt-3">
            Masukkan nomor telepon yang didaftarkan saat reservasi
          </p>
        </div>

        {/* Input */}
        <div className="bg-[#12121a] border border-white/5 rounded-2xl p-6 mb-6">
          <label className="text-xs text-white/50 font-body mb-2 block">Nomor Telepon</label>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="tel"
                value={phone}
                onChange={e => { setPhone(e.target.value); setError('') }}
                onKeyDown={e => e.key === 'Enter' && handleCek()}
                placeholder="08xxxxxxxxxx"
                className="w-full bg-[#1a1a28] border border-white/10 text-white font-body text-sm rounded-xl pl-9 pr-4 py-3 focus:outline-none focus:border-primary/50 transition-colors placeholder-white/20"
              />
            </div>
            <button
              onClick={handleCek}
              disabled={loading}
              className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-primary to-primary-600 text-black font-body font-500 text-sm rounded-xl hover:from-primary-400 hover:to-primary disabled:opacity-50 transition-all"
            >
              {loading ? 'Mencari...' : <><Search size={15} /> Cek</>}
            </button>
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2 mt-3 text-red-400 text-xs font-body bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
              <AlertCircle size={14} />
              {error}
            </div>
          )}
        </div>

        {/* Results */}
        {results && results.map((r, i) => (
          <div key={r.id} className="bg-[#12121a] border border-green-500/20 rounded-2xl overflow-hidden mb-4">
            <div className="h-1 bg-gradient-to-r from-green-400 to-emerald-500" />
            <div className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-white font-body font-500 text-sm">Reservasi #{i + 1}</span>
              </div>
              <div className="space-y-3">
                {[
                  { icon: <User size={14} />, label: 'Nama', value: r.name },
                  { icon: <Phone size={14} />, label: 'Telepon', value: r.phone },
                  { icon: <Calendar size={14} />, label: 'Tanggal', value: format(new Date(r.date + 'T00:00:00'), 'EEEE, dd MMMM yyyy', { locale: localeId }) },
                  { icon: <Clock size={14} />, label: 'Sesi', value: r.session_time.slice(0, 5) + ' WIB' },
                  { icon: <MapPin size={14} />, label: 'Alamat', value: r.address },
                ].map(item => (
                  <div key={item.label} className="flex gap-4 items-start">
                    <div className="flex items-center gap-2 text-white/30 shrink-0 w-24">
                      {item.icon}
                      <span className="text-xs font-body">{item.label}</span>
                    </div>
                    <span className="text-xs text-white/80 font-body">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}