import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { Zap, MapPin, Phone, Mail, Clock, Shield, Star, ChevronRight, Instagram, Facebook } from 'lucide-react'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#1fabe1]">
      <Navbar />

      {/* ─── HERO ─────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0">
          {/* Gradient mesh */}
          <div className="absolute inset-0 bg-[#d3d3d3]" />
          {/* Gold radial glow */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-500/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-primary-600/8 rounded-full blur-3xl" />
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'linear-gradient(rgba(31,171,225,1) 1px, transparent 1px), linear-gradient(90deg, rgba(31,171,225,1) 1px, transparent 1px)',
              backgroundSize: '80px 80px'
            }}
          />
          {/* Diagonal accent */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-primary-500/3 via-transparent to-transparent" />
        </div>

        {/* Floating orbs */}
        <div className="absolute top-32 right-20 w-3 h-3 bg-primary-400 rounded-full float opacity-60" style={{ animationDelay: '0s' }} />
        <div className="absolute top-64 right-40 w-2 h-2 bg-primary-300 rounded-full float opacity-40" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-48 left-32 w-2 h-2 bg-primary-500 rounded-full float opacity-50" style={{ animationDelay: '2s' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-500/10 border border-primary-500/20 rounded-full text-primary-400 text-xs font-body tracking-wider uppercase">
              <div className="w-1.5 h-1.5 bg-primary-400 rounded-full animate-pulse" />
              Terpercaya Sejak 2010
            </div>

            {/* Main title */}
            <div>
              <h1 className="font-display text-7xl lg:text-8xl font-300 leading-none text-[#000000] mb-2">
                Sinar
              </h1>
              <h1 className="font-display text-7xl lg:text-8xl font-700 leading-none text-gold-gradient">
                Abadi
              </h1>
            </div>

            {/* Slogan */}
            <p className="font-display text-xl lg:text-2xl text-white/50 italic font-300 leading-relaxed max-w-md">
              &ldquo;Solusi cepat &amp; terpercaya cahaya terang&rdquo;
            </p>

            {/* Description */}
            <p className="font-body text-white/50 max-w-md leading-relaxed text-sm">
              Kami hadir untuk memberikan solusi pencahayaan terbaik dengan teknologi terkini
              dan tim profesional yang berpengalaman. Reservasi mudah, hasil memuaskan.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/reservasi"
                className="group flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-primary-500 to-primary-600 text-black font-body font-500 text-sm rounded-xl hover:from-primary-400 hover:to-primary-500 transition-all shadow-lg shadow-[0_10px_15px_rgba(31,171,225,0.12)] hover:shadow-[0_12px_20px_rgba(31,171,225,0.18)] hover:-translate-y-0.5"
              >
                Reservasi Sekarang
                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#layanan"
                className="px-8 py-3.5 border border-white/10 text-white/70 hover:text-white hover:border-white/20 font-body text-sm rounded-xl transition-all hover:bg-white/5"
              >
                Pelajari Lebih
              </a>
            </div>
          </div>

          {/* Visual card */}
          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Main card */}
              <div className="absolute inset-8 rounded-3xl bg-gradient-to-br from-[#1a1a28] to-[#12121a] border border-white/5 shadow-2xl overflow-hidden">
                {/* Corner decorations */}
                <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-primary-500/30 rounded-tl-lg" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-primary-500/30 rounded-br-lg" />
              </div>
              {/* Floating badges */}
              <div className="absolute top-4 right-4 bg-[#1a1a28] border border-primary-500/20 rounded-2xl px-4 py-3 shadow-xl">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-primary-400" />
                  <span className="text-xs font-body text-white/70">Bergaransi</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20 text-xs font-body">
          <span>Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
        </div>
      </section>

      {/* ─── FOOTER ───────────────────────────────── */}
      <footer className="relative border-t border-white/5 py-10">
        <div className="absolute inset-0 bg-[#0a0a0f]" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                {/* gambar */}
              </div>
              <span className="font-display text-lg text-gold-gradient">Sinar Abadi</span>
            </div>
            <p className="text-white/30 text-xs font-body text-center">
              &copy; {new Date().getFullYear()} Sinar Abadi. Semua hak dilindungi.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-white/30 hover:text-primary-400 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="text-white/30 hover:text-primary-400 transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
