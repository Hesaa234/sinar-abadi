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
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#12121a] to-[#0a0a0f]" />
          {/* Gold radial glow */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-amber-600/8 rounded-full blur-3xl" />
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'linear-gradient(rgba(245,158,11,1) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,1) 1px, transparent 1px)',
              backgroundSize: '80px 80px'
            }}
          />
          {/* Diagonal accent */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-amber-500/3 via-transparent to-transparent" />
        </div>

        {/* Floating orbs */}
        <div className="absolute top-32 right-20 w-3 h-3 bg-amber-400 rounded-full float opacity-60" style={{ animationDelay: '0s' }} />
        <div className="absolute top-64 right-40 w-2 h-2 bg-amber-300 rounded-full float opacity-40" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-48 left-32 w-2 h-2 bg-amber-500 rounded-full float opacity-50" style={{ animationDelay: '2s' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-400 text-xs font-body tracking-wider uppercase">
              <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />
              Terpercaya Sejak 2010
            </div>

            {/* Main title */}
            <div>
              <h1 className="font-display text-7xl lg:text-8xl font-300 leading-none text-white/90 mb-2">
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
                className="group flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-body font-500 text-sm rounded-xl hover:from-amber-400 hover:to-amber-500 transition-all shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-0.5"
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

            {/* Stats */}
            <div className="flex gap-8 pt-4 border-t border-white/5">
              {[
                { value: '500+', label: 'Pelanggan Puas' },
                { value: '14+', label: 'Tahun Pengalaman' },
                { value: '99%', label: 'Kepuasan' },
              ].map(stat => (
                <div key={stat.label}>
                  <div className="font-display text-2xl font-600 text-amber-400">{stat.value}</div>
                  <div className="text-xs text-white/40 font-body">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual card */}
          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Main card */}
              <div className="absolute inset-8 rounded-3xl bg-gradient-to-br from-[#1a1a28] to-[#12121a] border border-white/5 shadow-2xl overflow-hidden">
                <div className="absolute inset-0 shimmer" />
                {/* Light burst */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="w-32 h-32 bg-amber-400/20 rounded-full blur-2xl float" />
                  <div className="absolute inset-4 bg-amber-300/30 rounded-full blur-xl float" style={{ animationDelay: '0.5s' }} />
                  <div className="absolute inset-8 flex items-center justify-center">
                    <Zap className="w-16 h-16 text-amber-400 float" fill="rgba(245,158,11,0.3)" style={{ animationDelay: '1s' }} />
                  </div>
                </div>
                {/* Corner decorations */}
                <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-amber-500/30 rounded-tl-lg" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-amber-500/30 rounded-br-lg" />
              </div>
              {/* Floating badges */}
              <div className="absolute top-4 right-4 bg-[#1a1a28] border border-amber-500/20 rounded-2xl px-4 py-3 shadow-xl">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-body text-white/70">Bergaransi</span>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 bg-[#1a1a28] border border-green-500/20 rounded-2xl px-4 py-3 shadow-xl">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-xs font-body text-white/70">Slot Tersedia</span>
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

      {/* ─── LAYANAN & LOKASI ─────────────────────── */}
      <section id="layanan" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#12121a] to-[#0a0a0f]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6">
          {/* Section header */}
          <div className="text-center mb-16">
            <p className="text-amber-500/70 text-xs font-body tracking-widest uppercase mb-3">Apa yang Kami Tawarkan</p>
            <h2 className="font-display text-5xl font-300 text-white/90">
              Layanan <span className="text-gold-gradient font-600">Unggulan</span>
            </h2>
            <div className="mt-4 w-16 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent mx-auto" />
          </div>

          {/* Service cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-20">
            {[
              {
                icon: <Zap className="w-6 h-6" />,
                title: 'Instalasi Cepat',
                desc: 'Tim profesional kami siap menangani instalasi dengan cepat dan rapi, meminimalkan gangguan aktivitas Anda.',
                accent: 'from-amber-500/20 to-amber-600/5',
                border: 'border-amber-500/15',
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: 'Bergaransi Penuh',
                desc: 'Setiap pekerjaan dilindungi garansi resmi. Kami memastikan kualitas terbaik untuk kepuasan Anda.',
                accent: 'from-blue-500/20 to-blue-600/5',
                border: 'border-blue-500/15',
              },
              {
                icon: <Star className="w-6 h-6" />,
                title: 'Material Premium',
                desc: 'Hanya menggunakan material berkualitas tinggi dari brand terpercaya untuk hasil yang tahan lama.',
                accent: 'from-purple-500/20 to-purple-600/5',
                border: 'border-purple-500/15',
              },
            ].map(service => (
              <div
                key={service.title}
                className={`relative rounded-2xl bg-gradient-to-br ${service.accent} border ${service.border} p-6 group hover:-translate-y-1 transition-all duration-300`}
              >
                <div className="absolute inset-0 rounded-2xl bg-[#12121a]/80 -z-0" />
                <div className="relative z-10">
                  <div className="text-amber-400 mb-4">{service.icon}</div>
                  <h3 className="font-display text-xl font-600 text-white mb-2">{service.title}</h3>
                  <p className="text-sm font-body text-white/50 leading-relaxed">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Location & Contact */}
          <div id="contact" className="grid lg:grid-cols-2 gap-8">
            {/* Lokasi */}
            <div className="rounded-2xl bg-[#12121a] border border-white/5 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="font-display text-2xl font-600 text-white">Lokasi Kami</h3>
              </div>
              <div className="space-y-3 text-white/60 font-body text-sm">
                <p className="text-white/80">Jl. Cahaya Terang No. 88</p>
                <p>Kelurahan Baru, Kecamatan Maju</p>
                <p>Kota Sinar, Jawa Tengah 12345</p>
              </div>
              <div className="mt-6 h-40 rounded-xl bg-[#1a1a28] border border-white/5 flex items-center justify-center">
                <div className="text-center text-white/30">
                  <MapPin className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-xs font-body">Google Maps Embed</p>
                  <p className="text-xs">(Tambahkan iframe maps Anda)</p>
                </div>
              </div>
            </div>

            {/* Kontak */}
            <div className="rounded-2xl bg-[#12121a] border border-white/5 p-8">
              <h3 className="font-display text-2xl font-600 text-white mb-6">Hubungi Kami</h3>
              <div className="space-y-5">
                {[
                  { icon: <Phone className="w-4 h-4" />, label: 'Telepon', value: '+62 812-3456-7890' },
                  { icon: <Mail className="w-4 h-4" />, label: 'Email', value: 'info@sinarabadi.com' },
                  { icon: <Clock className="w-4 h-4" />, label: 'Jam Operasional', value: 'Senin – Sabtu, 08:00 – 17:00' },
                ].map(item => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-white/40 font-body mb-0.5">{item.label}</p>
                      <p className="text-white/80 font-body text-sm">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Reservasi CTA */}
              <Link
                href="/reservasi"
                className="mt-8 w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-body font-500 text-sm rounded-xl hover:from-amber-400 hover:to-amber-500 transition-all"
              >
                Buat Reservasi Sekarang
                <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ───────────────────────────────── */}
      <footer className="relative border-t border-white/5 py-10">
        <div className="absolute inset-0 bg-[#0a0a0f]" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-black" fill="black" />
              </div>
              <span className="font-display text-lg text-gold-gradient">Sinar Abadi</span>
            </div>
            <p className="text-white/30 text-xs font-body text-center">
              &copy; {new Date().getFullYear()} Sinar Abadi. Semua hak dilindungi.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-white/30 hover:text-amber-400 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="text-white/30 hover:text-amber-400 transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
