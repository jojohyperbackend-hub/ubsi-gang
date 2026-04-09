// src/app/login/page.tsx

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { signInWithGoogle } from '@/lib/firebase'
import { supabase } from '@/lib/supabase'
import { Building2, Mail, Lock, ArrowRight, Sparkles, Eye, EyeOff } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'mahasiswa' | 'dosen' | 'admin'>('mahasiswa')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleGoogleLogin = async () => {
    setLoading(true)
    setError('')
    try {
      const user = await signInWithGoogle()
      
      const { data: existingUser } = await supabase
        .from('ubsigang')
        .select('*')
        .eq('email', user.email)
        .eq('role', 'mahasiswa')
        .single()

      if (!existingUser) {
        await supabase.from('ubsigang').insert({
          email: user.email,
          name: user.displayName,
          role: 'mahasiswa'
        })
      }

      document.cookie = `isLoggedIn=true; path=/`
      document.cookie = `userRole=mahasiswa; path=/`
      document.cookie = `userEmail=${user.email}; path=/`

      router.push('/dashboard/mahasiswa')
    } catch (err: any) {
      setError(err.message || 'Gagal login dengan Google')
    } finally {
      setLoading(false)
    }
  }

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const role = activeTab
      const correctPassword = role === 'dosen' 
        ? process.env.NEXT_PUBLIC_DOSEN_PASSWORD
        : process.env.NEXT_PUBLIC_ADMIN_PASSWORD

      if (password !== correctPassword) {
        throw new Error('Password salah!')
      }

      const { data: existingUser } = await supabase
        .from('ubsigang')
        .select('*')
        .eq('email', email)
        .eq('role', role)
        .single()

      if (!existingUser) {
        await supabase.from('ubsigang').insert({
          email,
          name: email.split('@')[0],
          role,
          password
        })
      }

      document.cookie = `isLoggedIn=true; path=/`
      document.cookie = `userRole=${role}; path=/`
      document.cookie = `userEmail=${email}; path=/`

      router.push(`/dashboard/${role}`)
    } catch (err: any) {
      setError(err.message || 'Login gagal')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F7FA] via-[#EEF2F7] to-[#F5F7FA] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-[#0EA5E9]/20 to-[#005FCC]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-[#F58220]/20 to-[#004A9F]/10 rounded-full blur-3xl" />

      <div className="w-full max-w-5xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="hidden lg:block">
            <div className="bg-gradient-to-br from-[#004A9F] to-[#003B7A] rounded-3xl p-12 text-white shadow-2xl">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-14 h-14 bg-gradient-to-br from-[#0EA5E9] to-[#005FCC] rounded-xl flex items-center justify-center">
                  <Building2 className="w-8 h-8" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">UBSI Gang</h1>
                  <p className="text-[#0EA5E9] text-sm">Manajemen Magang Digital</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold mb-4">Kelola Magang Lebih Mudah</h2>
              <p className="text-white/80 leading-relaxed mb-8">
                Platform terpadu untuk mahasiswa mengajukan magang, dosen memberikan penilaian, 
                dan admin memonitor semua aktivitas secara real-time.
              </p>

              <div className="space-y-4">
                {[
                  'Login cepat dengan Google',
                  'Upload dokumen ke cloud',
                  'Track status real-time',
                  'Dashboard analytics lengkap'
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-[#0EA5E9]/20 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-[#0EA5E9] rounded-full" />
                    </div>
                    <span className="text-sm text-white/90">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 border border-[#E5EAF1]">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0EA5E9]/10 rounded-full mb-4">
                <Sparkles className="w-4 h-4 text-[#0EA5E9]" />
                <span className="text-sm font-semibold text-[#004A9F]">Selamat Datang</span>
              </div>
              <h2 className="text-3xl font-bold text-[#1F2937] mb-2">Login ke Platform</h2>
              <p className="text-[#6B7280]">Pilih role untuk melanjutkan</p>
            </div>

            <div className="flex gap-2 p-1 bg-[#F5F7FA] rounded-xl mb-8">
              {(['mahasiswa', 'dosen', 'admin'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-3 px-4 rounded-lg font-semibold text-sm transition-all duration-300 ${
                    activeTab === tab
                      ? 'bg-gradient-to-r from-[#005FCC] to-[#0EA5E9] text-white shadow-lg'
                      : 'text-[#6B7280] hover:text-[#1F2937]'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                {error}
              </div>
            )}

            {activeTab === 'mahasiswa' ? (
              <div className="space-y-4">
                <button
                  onClick={handleGoogleLogin}
                  disabled={loading}
                  className="w-full py-4 bg-white border-2 border-[#E5EAF1] rounded-xl font-semibold text-[#1F2937] hover:border-[#005FCC] hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  {loading ? 'Loading...' : 'Login dengan Google'}
                </button>

                <div className="text-center text-sm text-[#6B7280] mt-4">
                  <p>🎓 Khusus mahasiswa UBSI</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePasswordLogin} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                    Email {activeTab === 'dosen' ? 'Dosen' : 'Admin'}
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7280]" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={`email.${activeTab}@ubsi.ac.id`}
                      required
                      className="w-full pl-12 pr-4 py-4 border-2 border-[#E5EAF1] rounded-xl focus:border-[#005FCC] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7280]" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      className="w-full pl-12 pr-12 py-4 border-2 border-[#E5EAF1] rounded-xl focus:border-[#005FCC] focus:outline-none transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#1F2937] transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-gradient-to-r from-[#005FCC] to-[#0EA5E9] text-white rounded-xl font-bold hover:shadow-xl hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2"
                >
                  {loading ? 'Loading...' : 'Login Sekarang'}
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
            )}

            <div className="mt-8 text-center">
              <a 
                href="/"
                className="text-sm text-[#6B7280] hover:text-[#004A9F] transition-colors"
              >
                ← Kembali ke Beranda
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}