// src/app/page.tsx

'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { 
  ArrowRight, 
  FileCheck, 
  Users, 
  TrendingUp, 
  Award,
  Building2,
  BookOpen,
  Sparkles,
  CheckCircle2,
  Clock,
  Target
} from 'lucide-react'

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0)
  const heroRef = useRef<HTMLDivElement>(null)
  const featuresRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const parallaxTransform = `translateY(${scrollY * 0.5}px)`
  const fadeIn = scrollY > 100 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'

  return (
    <div className="min-h-screen bg-[#F5F7FA] overflow-x-hidden">
      {/* Navbar - Fixed dengan blur effect */}
      <nav 
        className="fixed top-0 w-full z-50 transition-all duration-500"
        style={{
          backgroundColor: scrollY > 50 ? 'rgba(0, 59, 122, 0.95)' : 'rgba(0, 59, 122, 1)',
          backdropFilter: scrollY > 50 ? 'blur(10px)' : 'none',
          boxShadow: scrollY > 50 ? '0 4px 20px rgba(0, 0, 0, 0.1)' : 'none'
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#0EA5E9] to-[#005FCC] rounded-xl flex items-center justify-center shadow-lg">
              <Building2 className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">UBSI Gang</h1>
              <p className="text-xs text-[#0EA5E9]">Manajemen Magang Digital</p>
            </div>
          </div>
          <Link 
            href="/login"
            className="px-6 py-2.5 bg-gradient-to-r from-[#005FCC] to-[#0EA5E9] text-white rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
          >
            Masuk
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </nav>

      {/* Hero Section - Parallax */}
      <div ref={heroRef} className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Animated Gradients */}
        <div 
          className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-[#0EA5E9]/20 to-[#005FCC]/10 rounded-full blur-3xl"
          style={{ transform: parallaxTransform }}
        />
        <div 
          className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-[#F58220]/20 to-[#005FCC]/10 rounded-full blur-3xl"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-[#E5EAF1] shadow-sm">
                <Sparkles className="w-4 h-4 text-[#F58220]" />
                <span className="text-sm font-medium text-[#1F2937]">Platform Official UBSI</span>
              </div>

              <h1 className="text-5xl lg:text-6xl font-extrabold text-[#1F2937] leading-tight">
                Kelola Magang
                <span className="block mt-2 bg-gradient-to-r from-[#004A9F] to-[#0EA5E9] bg-clip-text text-transparent">
                  Lebih Mudah & Cepat
                </span>
              </h1>

              <p className="text-lg text-[#6B7280] leading-relaxed">
                Setiap semester, ribuan mahasiswa UBSI nyari tempat magang. Admin BAK kewalahan urus berkas manual. 
                Dosen susah kasih nilai karena data berantakan. Makanya kami bikin platform ini—biar semua prosesnya 
                digital, cepat, dan gak ribet lagi.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/login"
                  className="group px-8 py-4 bg-gradient-to-r from-[#005FCC] to-[#0EA5E9] text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
                >
                  Mulai Sekarang
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="px-8 py-4 bg-white text-[#004A9F] rounded-xl font-bold text-lg border-2 border-[#E5EAF1] hover:border-[#005FCC] hover:shadow-lg transition-all duration-300">
                  Lihat Demo
                </button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                {[
                  { num: '5K+', label: 'Mahasiswa' },
                  { num: '200+', label: 'Perusahaan' },
                  { num: '98%', label: 'Approval Rate' }
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-3xl font-bold text-[#004A9F]">{stat.num}</div>
                    <div className="text-sm text-[#6B7280] mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative">
              <div 
                className="relative bg-white rounded-3xl shadow-2xl p-8 border border-[#E5EAF1]"
                style={{ transform: `translateY(${scrollY * 0.1}px)` }}
              >
                <div className="space-y-4">
                  {/* Mock Dashboard Preview */}
                  <div className="flex items-center justify-between pb-4 border-b border-[#E5EAF1]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#0EA5E9] to-[#005FCC] rounded-lg flex items-center justify-center">
                        <FileCheck className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-bold text-[#1F2937]">Dashboard Magang</div>
                        <div className="text-xs text-[#6B7280]">Real-time monitoring</div>
                      </div>
                    </div>
                    <div className="px-3 py-1 bg-[#0EA5E9]/10 rounded-full text-xs font-medium text-[#0EA5E9]">
                      Live
                    </div>
                  </div>

                  {[
                    { icon: CheckCircle2, label: 'Pengajuan Magang', status: 'Disetujui', color: '#0EA5E9' },
                    { icon: Clock, label: 'Upload Dokumen', status: 'Pending', color: '#F58220' },
                    { icon: Award, label: 'Penilaian Dosen', status: 'Selesai', color: '#004A9F' }
                  ].map((item, i) => (
                    <div 
                      key={i}
                      className="flex items-center justify-between p-4 bg-[#F5F7FA] rounded-xl hover:bg-white hover:shadow-md transition-all duration-300 cursor-pointer"
                      style={{ 
                        transform: `translateX(${scrollY * 0.02 * (i + 1)}px)`,
                        transition: 'all 0.3s ease'
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${item.color}15` }}
                        >
                          <item.icon className="w-5 h-5" style={{ color: item.color }} />
                        </div>
                        <div>
                          <div className="font-semibold text-[#1F2937] text-sm">{item.label}</div>
                          <div className="text-xs text-[#6B7280]">Status: {item.status}</div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#6B7280]" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating Elements */}
              <div 
                className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-[#F58220] to-[#F58220]/50 rounded-2xl shadow-xl flex items-center justify-center"
                style={{ transform: `rotate(${scrollY * 0.1}deg)` }}
              >
                <Sparkles className="w-12 h-12 text-white" />
              </div>
              <div 
                className="absolute -bottom-6 -left-6 w-20 h-20 bg-gradient-to-br from-[#0EA5E9] to-[#005FCC] rounded-2xl shadow-xl"
                style={{ transform: `rotate(${-scrollY * 0.1}deg)` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Problem Section */}
      <div className="py-20 bg-white relative overflow-hidden">
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#E5EAF1] to-transparent"
        />
        <div className={`max-w-7xl mx-auto px-6 transition-all duration-1000 ${fadeIn}`}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#F58220]/10 rounded-full mb-4">
              <Target className="w-4 h-4 text-[#F58220]" />
              <span className="text-sm font-semibold text-[#F58220]">Kenapa Harus Digital?</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#1F2937] mb-4">
              Masalah yang Sering Terjadi
            </h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
              Sebelum ada platform ini, proses magang di UBSI penuh kendala
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: FileCheck,
                title: 'Berkas Hilang',
                desc: 'Mahasiswa ngumpulin berkas ke BAK, eh ilang. Harus ngulang dari awal lagi. Waktu kebuang buat ngurusin administrasi doang.',
                color: '#004A9F'
              },
              {
                icon: Clock,
                title: 'Proses Lama',
                desc: 'Dari ngajuin sampai approved bisa 2-3 minggu. Padahal perusahaan udah nunggu. Banyak yang kehilangan kesempatan magang gara-gara ini.',
                color: '#F58220'
              },
              {
                icon: Users,
                title: 'Koordinasi Susah',
                desc: 'Dosen gak tau mahasiswanya lagi magang dimana. Mau kasih nilai ribet. Datanya gak tersentralisasi, semua masih manual di Excel.',
                color: '#0EA5E9'
              }
            ].map((problem, i) => (
              <div 
                key={i}
                className="group relative bg-[#F5F7FA] rounded-2xl p-8 hover:bg-white hover:shadow-2xl transition-all duration-500 border border-[#E5EAF1]"
                style={{
                  transform: scrollY > 300 ? 'translateY(0)' : 'translateY(30px)',
                  opacity: scrollY > 300 ? 1 : 0,
                  transitionDelay: `${i * 100}ms`
                }}
              >
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: `${problem.color}15` }}
                >
                  <problem.icon className="w-8 h-8" style={{ color: problem.color }} />
                </div>
                <h3 className="text-xl font-bold text-[#1F2937] mb-3">{problem.title}</h3>
                <p className="text-[#6B7280] leading-relaxed">{problem.desc}</p>
                
                {/* Decorative gradient */}
                <div 
                  className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                  style={{ backgroundColor: problem.color }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div ref={featuresRef} className="py-20 bg-[#EEF2F7] relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full" 
            style={{ 
              backgroundImage: `radial-gradient(circle, #004A9F 1px, transparent 1px)`,
              backgroundSize: '50px 50px'
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-4 shadow-sm">
              <Sparkles className="w-4 h-4 text-[#005FCC]" />
              <span className="text-sm font-semibold text-[#004A9F]">Solusi Digital</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#1F2937] mb-4">
              Fitur Utama Platform
            </h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
              Semua yang lo butuhin buat kelola magang, ada di sini
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {[
              {
                icon: Users,
                title: 'Login Multi-Role',
                desc: 'Mahasiswa pake Google. Dosen & Admin pake password khusus. Setiap role punya dashboard sendiri sesuai kebutuhan.',
                features: ['Google OAuth untuk mahasiswa', 'Password secure untuk staff', 'Dashboard role-based'],
                color: '#004A9F',
                gradient: 'from-[#004A9F] to-[#005FCC]'
              },
              {
                icon: FileCheck,
                title: 'Pengajuan Magang',
                desc: 'Isi form, upload dokumen (CV, surat, dll), submit. Semua tersimpan di cloud. Gak bakal hilang. Track status real-time.',
                features: ['Upload multiple file', 'Status tracking live', 'Notifikasi otomatis'],
                color: '#0EA5E9',
                gradient: 'from-[#0EA5E9] to-[#005FCC]'
              },
              {
                icon: Award,
                title: 'Sistem Penilaian',
                desc: 'Dosen kasih score langsung di platform. Ada feedback tertulis. Mahasiswa bisa lihat nilai & komentar secara transparan.',
                features: ['Scoring digital', 'Feedback detail', 'History nilai tersimpan'],
                color: '#F58220',
                gradient: 'from-[#F58220] to-[#F58220]/80'
              },
              {
                icon: TrendingUp,
                title: 'Dashboard Analytics',
                desc: 'Admin bisa liat statistik lengkap: berapa yang apply, berapa approved, trend per bulan. Data-driven decision making.',
                features: ['Real-time stats', 'Chart & grafik', 'Export laporan'],
                color: '#005FCC',
                gradient: 'from-[#005FCC] to-[#0EA5E9]'
              }
            ].map((feature, i) => (
              <div 
                key={i}
                className="group relative bg-white rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 border border-[#E5EAF1]"
                style={{
                  transform: scrollY > 800 ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.95)',
                  opacity: scrollY > 800 ? 1 : 0,
                  transitionDelay: `${i * 150}ms`
                }}
              >
                {/* Icon Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div 
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-[#1F2937] mb-2">{feature.title}</h3>
                    <p className="text-[#6B7280]">{feature.desc}</p>
                  </div>
                </div>

                {/* Feature List */}
                <div className="space-y-3 pl-20">
                  {feature.features.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 group/item">
                      <div 
                        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 group-hover/item:scale-110 transition-transform"
                        style={{ backgroundColor: `${feature.color}15` }}
                      >
                        <CheckCircle2 className="w-4 h-4" style={{ color: feature.color }} />
                      </div>
                      <span className="text-sm text-[#6B7280] group-hover/item:text-[#1F2937] transition-colors">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Hover Gradient Effect */}
                <div 
                  className="absolute -bottom-px left-0 right-0 h-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-3xl"
                  style={{ backgroundImage: `linear-gradient(to right, ${feature.color}, ${feature.color}80)` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why This Platform Matters */}
      <div className="py-20 bg-gradient-to-br from-[#004A9F] via-[#003B7A] to-[#004A9F] text-white relative overflow-hidden">
        {/* Animated Background Elements */}
        <div 
          className="absolute top-20 right-20 w-64 h-64 bg-[#0EA5E9]/20 rounded-full blur-3xl"
          style={{ transform: `translate(${scrollY * 0.1}px, ${scrollY * 0.05}px)` }}
        />
        <div 
          className="absolute bottom-20 left-20 w-80 h-80 bg-[#F58220]/20 rounded-full blur-3xl"
          style={{ transform: `translate(${-scrollY * 0.1}px, ${-scrollY * 0.05}px)` }}
        />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Kenapa Platform Ini Penting?
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              Magang itu wajib buat lulus. Tapi prosesnya sering bikin stres. Platform ini hadir untuk
              ubah pengalaman magang jadi lebih smooth, efisien, dan transparan buat semua pihak.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left: Benefits */}
            <div className="space-y-6">
              {[
                {
                  title: 'Hemat Waktu & Tenaga',
                  desc: 'Gak perlu lagi bolak-balik ke BAK cuma buat ngumpulin berkas. Semua online, 24/7 bisa diakses dari mana aja.',
                  icon: Clock
                },
                {
                  title: 'Transparansi Penuh',
                  desc: 'Mahasiswa tau statusnya dimana. Dosen tau siapa yang lagi magang. Admin punya data lengkap. Gak ada yang ketinggalan info.',
                  icon: Target
                },
                {
                  title: 'Data Aman & Terorganisir',
                  desc: 'Semua data tersimpan di database cloud. Backup otomatis. Berkas gak bakal hilang. Histori nilai juga kerekam semua.',
                  icon: Award
                }
              ].map((benefit, i) => (
                <div 
                  key={i}
                  className="flex gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 border border-white/20"
                  style={{
                    transform: scrollY > 1400 ? 'translateX(0)' : 'translateX(-50px)',
                    opacity: scrollY > 1400 ? 1 : 0,
                    transitionDelay: `${i * 100}ms`
                  }}
                >
                  <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-6 h-6 text-[#0EA5E9]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                    <p className="text-white/70 leading-relaxed">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Impact Stats */}
            <div 
              className="bg-white/10 backdrop-blur-md rounded-3xl p-10 border border-white/20"
              style={{
                transform: scrollY > 1400 ? 'scale(1)' : 'scale(0.9)',
                opacity: scrollY > 1400 ? 1 : 0,
                transition: 'all 0.8s ease-out'
              }}
            >
              <h3 className="text-2xl font-bold mb-8 text-center">Target Impact 2026</h3>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: '90%', label: 'Pengurangan Waktu Proses', color: '#0EA5E9' },
                  { value: '100%', label: 'Berkas Tersimpan Aman', color: '#F58220' },
                  { value: '5000+', label: 'Mahasiswa Terbantu', color: '#0EA5E9' },
                  { value: '24/7', label: 'Akses Kapan Saja', color: '#F58220' }
                ].map((stat, i) => (
                  <div 
                    key={i}
                    className="text-center p-6 bg-white/10 rounded-2xl hover:bg-white/20 transition-all duration-300"
                  >
                    <div 
                      className="text-4xl font-black mb-2"
                      style={{ color: stat.color }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-sm text-white/70 leading-tight">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-white relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-[#F5F7FA] via-white to-[#EEF2F7]"
        />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div 
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#0EA5E9]/10 rounded-full mb-6"
            style={{
              transform: scrollY > 1800 ? 'scale(1)' : 'scale(0.8)',
              opacity: scrollY > 1800 ? 1 : 0,
              transition: 'all 0.5s ease-out'
            }}
          >
            <Sparkles className="w-4 h-4 text-[#0EA5E9]" />
            <span className="text-sm font-semibold text-[#004A9F]">Siap Mulai?</span>
          </div>

          <h2 
            className="text-4xl lg:text-5xl font-bold text-[#1F2937] mb-6"
            style={{
              transform: scrollY > 1800 ? 'translateY(0)' : 'translateY(20px)',
              opacity: scrollY > 1800 ? 1 : 0,
              transition: 'all 0.6s ease-out 0.1s'
            }}
          >
            Mulai Kelola Magang Sekarang
          </h2>
          
          <p 
            className="text-xl text-[#6B7280] mb-10 max-w-2xl mx-auto"
            style={{
              transform: scrollY > 1800 ? 'translateY(0)' : 'translateY(20px)',
              opacity: scrollY > 1800 ? 1 : 0,
              transition: 'all 0.6s ease-out 0.2s'
            }}
          >
            Bergabung dengan ribuan mahasiswa UBSI yang udah ngerasain kemudahan proses magang digital
          </p>

          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            style={{
              transform: scrollY > 1800 ? 'translateY(0)' : 'translateY(20px)',
              opacity: scrollY > 1800 ? 1 : 0,
              transition: 'all 0.6s ease-out 0.3s'
            }}
          >
            <Link 
              href="/login"
              className="group px-10 py-5 bg-gradient-to-r from-[#005FCC] to-[#0EA5E9] text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
            >
              Masuk ke Platform
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
            <button className="px-10 py-5 bg-white text-[#004A9F] rounded-xl font-bold text-lg border-2 border-[#E5EAF1] hover:border-[#005FCC] hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-3">
              <BookOpen className="w-5 h-5" />
              Panduan Lengkap
            </button>
          </div>

          {/* Trust Badges */}
          <div className="mt-16 pt-12 border-t border-[#E5EAF1]">
            <div className="grid grid-cols-3 gap-8 items-center opacity-60">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#004A9F]">✓ Secure</div>
                <div className="text-sm text-[#6B7280] mt-1">Data Terenkripsi</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#004A9F]">✓ Fast</div>
                <div className="text-sm text-[#6B7280] mt-1">Response {'<'} 2s</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#004A9F]">✓ 24/7</div>
                <div className="text-sm text-[#6B7280] mt-1">Always Online</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#003B7A] text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-[#0EA5E9] to-[#005FCC] rounded-lg flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div className="text-xl font-bold">UBSI Gang</div>
              </div>
              <p className="text-white/70 text-sm leading-relaxed">
                Platform manajemen magang digital untuk Universitas Bina Sarana Informatika
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm">
                <div className="text-white/70 hover:text-white transition-colors cursor-pointer">Tentang Platform</div>
                <div className="text-white/70 hover:text-white transition-colors cursor-pointer">Panduan Penggunaan</div>
                <div className="text-white/70 hover:text-white transition-colors cursor-pointer">FAQ</div>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-4">Kontak</h4>
              <div className="space-y-2 text-sm text-white/70">
                <div>Email: magang@ubsi.ac.id</div>
                <div>Phone: (021) 1234-5678</div>
                <div>Campus: Jakarta, Indonesia</div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 text-center text-sm text-white/50">
            © 2026 UBSI Gang. Developed by IT Team UBSI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}