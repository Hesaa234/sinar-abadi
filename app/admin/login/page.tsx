'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Zap, Lock, User, Eye, EyeOff } from 'lucide-react'

export default function AdminLoginPage() {
  const router = useRouter()
  const [form, setForm] = useState({ username: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleLogin() {
    if (!form.username || !form.password) { setError('Isi username dan password'); return }
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const json = await res.json()
      if (json.success) {
        router.push('/admin/dashboard')
      } else {
        setError(json.error || 'Login gagal')
      }
    } catch {
      setError('Terjadi kesalahan')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: 'linear-gradient(rgba(31,171,225,1) 1px, transparent 1px), linear-gradient(90deg, rgba(31,171,225,1) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="relative w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center mx-auto mb-4 shadow-xl shadow-[0_10px_20px_rgba(31,171,225,0.15)]">
            <Zap className="w-7 h-7 text-black" fill="black" />
          </div>
          <h1 className="font-display text-3xl font-600 text-white">Admin Panel</h1>
          <p className="text-white/30 text-sm font-body mt-1">Sinar Abadi</p>
        </div>

        {/* Card */}
        <div className="bg-[#12121a] border border-white/5 rounded-2xl p-7 shadow-2xl">
          <div className="space-y-4">
            {/* Username */}
            <div>
              <label className="text-xs text-white/50 font-body mb-1.5 block">Username</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type="text"
                  value={form.username}
                  onChange={e => { setForm(p => ({ ...p, username: e.target.value })); setError('') }}
                  onKeyDown={e => e.key === 'Enter' && handleLogin()}
                  placeholder="Username"
                  autoComplete="username"
                  className="w-full bg-[#1a1a28] border border-white/10 text-white font-body text-sm rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-primary/50 transition-colors placeholder-white/20"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-xs text-white/50 font-body mb-1.5 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => { setForm(p => ({ ...p, password: e.target.value })); setError('') }}
                  onKeyDown={e => e.key === 'Enter' && handleLogin()}
                  placeholder="Password"
                  autoComplete="current-password"
                  className="w-full bg-[#1a1a28] border border-white/10 text-white font-body text-sm rounded-xl pl-10 pr-10 py-3 focus:outline-none focus:border-primary/50 transition-colors placeholder-white/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-red-400 text-xs font-body bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-black font-body font-500 text-sm rounded-xl hover:from-primary-400 hover:to-primary-500 disabled:opacity-50 transition-all mt-2"
            >
              {loading ? 'Masuk...' : 'Masuk'}
            </button>
          </div>
        </div>

        <p className="text-center text-white/20 text-xs font-body mt-6">
          Sinar Abadi Admin Panel &copy; {new Date().getFullYear()}
        </p>
      </div>
    </main>
  )
}
