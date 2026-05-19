'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X, Zap } from 'lucide-react'

const navLinks = [
  { label: 'Beranda', href: '/' },
  { label: 'Reservasi', href: '/reservasi' },
  { label: 'Contact Us', href: '/#contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      {/* Backdrop blur bar */}
      <div className="absolute inset-0 bg-[#1fabe1]/80 backdrop-blur-xl border-b border-white/5" />

      <div className="relative max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-lg shadow-[0_10px_15px_rgba(31,171,225,0.15)] group-hover:shadow-[0_12px_20px_rgba(31,171,225,0.22)] transition-all">
            
          </div>
          <span className="font-display text-xl font-600">Sinar Abadi</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors font-body ${
                pathname === link.href
                  ? 'text-primary-400'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Login Button */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/admin/login"
            className="px-4 py-1.5 text-sm border border-primary/40 text-primary-400 rounded-full hover:bg-primary/10 hover:border-primary-400 transition-all font-body"
          >
            Login
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white/70 hover:text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="relative md:hidden bg-[#12121a]/95 backdrop-blur-xl border-b border-white/5 px-6 py-4 space-y-3">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block text-white/70 hover:text-white py-2 border-b border-white/5 text-sm"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admin/login"
            onClick={() => setOpen(false)}
            className="block text-primary-400 py-2 text-sm"
          >
            Login Admin
          </Link>
        </div>
      )}
    </nav>
  )
}
