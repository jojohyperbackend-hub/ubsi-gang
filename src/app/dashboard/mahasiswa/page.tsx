// src/app/dashboard/mahasiswa/page.tsx

'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  FileText,
  Upload,
  CheckCircle2,
  Clock,
  XCircle,
  Building2,
  Calendar,
  LogOut,
  Loader2,
  X,
  FileCheck,
  RefreshCw,
} from 'lucide-react'

// ── Toast ────────────────────────────────────────────────────────────────────
type ToastType = 'success' | 'error' | 'info'
interface Toast { id: number; message: string; type: ToastType }

function ToastContainer({ toasts, remove }: { toasts: Toast[]; remove: (id: number) => void }) {
  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-2">
      {toasts.map(t => (
        <div
          key={t.id}
          className={`flex items-center gap-3 px-5 py-3 rounded-xl shadow-lg text-white text-sm font-medium transition-all
            ${t.type === 'success' ? 'bg-green-500' : t.type === 'error' ? 'bg-red-500' : 'bg-[#005FCC]'}`}
        >
          <span>{t.message}</span>
          <button onClick={() => remove(t.id)}><X className="w-4 h-4" /></button>
        </div>
      ))}
    </div>
  )
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function MahasiswaDashboard() {
  const router = useRouter()

  // Auth
  const [userEmail, setUserEmail] = useState('')
  const [userName, setUserName] = useState('')

  // UI state
  const [pageLoading, setPageLoading] = useState(true)
  const [loading, setLoading] = useState(false)
  const [uploadLoading, setUploadLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])

  // Form state
  const [companyName, setCompanyName] = useState('')
  const [position, setPosition] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [files, setFiles] = useState<File[]>([])

  // Data
  const [internshipData, setInternshipData] = useState<any>(null)

  // ── Toast helpers ──────────────────────────────────────────────────────────
  const addToast = (message: string, type: ToastType = 'info') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000)
  }
  const removeToast = (id: number) => setToasts(prev => prev.filter(t => t.id !== id))

  // ── Load data on mount ─────────────────────────────────────────────────────
  useEffect(() => {
    const email = document.cookie
      .split('; ')
      .find(row => row.startsWith('userEmail='))
      ?.split('=')[1]

    if (!email) {
      router.push('/login')
      return
    }

    setUserEmail(decodeURIComponent(email))
    loadInternshipData(decodeURIComponent(email))
  }, [])

  const loadInternshipData = async (email: string) => {
    setPageLoading(true)
    try {
      const res = await fetch(`/api/crud?email=${encodeURIComponent(email)}&role=mahasiswa`)
      const result = await res.json()

      if (result.success) {
        // API returns array — ambil elemen pertama
        const row = Array.isArray(result.data) ? result.data[0] ?? null : result.data ?? null
        setInternshipData(row)

        if (row) {
          // Nama dari DB lebih akurat dari prefix email
          setUserName(row.name || email.split('@')[0])
          setCompanyName(row.company_name || '')
          setPosition(row.position || '')
          setStartDate(row.start_date || '')
          setEndDate(row.end_date || '')
        } else {
          setUserName(email.split('@')[0])
        }
      } else {
        addToast(result.error || 'Gagal memuat data', 'error')
      }
    } catch (error) {
      console.error('[loadInternshipData]', error)
      addToast('Gagal terhubung ke server', 'error')
    } finally {
      setPageLoading(false)
    }
  }

  // ── File handling ──────────────────────────────────────────────────────────
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return
    const selected = Array.from(e.target.files).filter(file => {
      const validType =
        file.type === 'application/pdf' ||
        file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      const validSize = file.size <= 12 * 1024 * 1024
      if (!validType) { addToast(`${file.name}: harus PDF atau DOCX`, 'error'); return false }
      if (!validSize) { addToast(`${file.name}: melebihi batas 12MB`, 'error'); return false }
      return true
    })
    setFiles(selected)
  }

  const removeFile = (index: number) => setFiles(files.filter((_, i) => i !== index))

  const uploadFiles = async (): Promise<string[]> => {
    if (files.length === 0) return []
    setUploadLoading(true)
    return new Promise((resolve) => {
      const formData = new FormData()
      files.forEach(file => formData.append('files', file))
      const xhr = new XMLHttpRequest()
      xhr.open('POST', '/api/upload')
      xhr.onload = () => {
        setUploadLoading(false)
        try {
          const result = JSON.parse(xhr.responseText)
          if (xhr.status >= 200 && xhr.status < 300) {
            resolve(result.urls || [])
          } else {
            addToast(result.error || 'Upload gagal', 'error')
            resolve([])
          }
        } catch {
          addToast('Upload gagal, coba lagi', 'error')
          resolve([])
        }
      }
      xhr.onerror = () => {
        setUploadLoading(false)
        console.error('[uploadFiles] XHR error')
        addToast('Upload gagal, coba lagi', 'error')
        resolve([])
      }
      xhr.send(formData)
    })
  }

  // ── Submit ─────────────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validasi tanggal
    if (startDate && endDate && startDate > endDate) {
      addToast('Tanggal mulai tidak boleh setelah tanggal selesai', 'error')
      return
    }

    setLoading(true)
    try {
      const uploadedUrls = await uploadFiles()

      const payload = {
        email: userEmail,
        name: userName,
        role: 'mahasiswa',
        company_name: companyName,
        position,
        start_date: startDate,
        end_date: endDate,
        status: 'pending',
        documents: {
          urls: uploadedUrls,
          names: files.map(f => f.name),
        },
      }

      const isUpdate = !!internshipData?.id
      const res = await fetch('/api/crud', {
        method: isUpdate ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(isUpdate ? { id: internshipData.id, ...payload } : payload),
      })

      const result = await res.json()

      if (result.success) {
        addToast('Pengajuan magang berhasil dikirim!', 'success')
        setShowForm(false)
        setFiles([])
        await loadInternshipData(userEmail)
      } else {
        addToast(result.error || 'Gagal mengajukan magang', 'error')
      }
    } catch (error) {
      console.error('[handleSubmit]', error)
      addToast('Terjadi kesalahan, coba lagi', 'error')
    } finally {
      setLoading(false)
    }
  }

  // ── Logout ─────────────────────────────────────────────────────────────────
  const handleLogout = () => {
    const expire = 'expires=Thu, 01 Jan 1970 00:00:01 GMT; path=/'
    document.cookie = `isLoggedIn=; ${expire}`
    document.cookie = `userRole=; ${expire}`
    document.cookie = `userEmail=; ${expire}`
    router.push('/login')
  }

  // ── Status helpers ─────────────────────────────────────────────────────────
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-700 border-green-200'
      case 'rejected': return 'bg-red-100 text-red-700 border-red-200'
      default: return 'bg-yellow-100 text-yellow-700 border-yellow-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle2 className="w-5 h-5" />
      case 'rejected': return <XCircle className="w-5 h-5" />
      default: return <Clock className="w-5 h-5" />
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'approved': return 'Disetujui'
      case 'rejected': return 'Ditolak'
      default: return 'Menunggu'
    }
  }

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <ToastContainer toasts={toasts} remove={removeToast} />

      {/* Navbar */}
      <nav className="bg-[#003B7A] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#0EA5E9] to-[#005FCC] rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">UBSI Gang</h1>
              <p className="text-xs text-[#0EA5E9]">Dashboard Mahasiswa</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-semibold">{userName || '—'}</p>
              <p className="text-xs text-white/70">{userEmail}</p>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg font-semibold transition-colors flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* Page loading */}
        {pageLoading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <Loader2 className="w-10 h-10 text-[#005FCC] animate-spin" />
            <p className="text-[#6B7280]">Memuat data...</p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-[#1F2937]">Dashboard Magang</h2>
                <p className="text-[#6B7280] mt-1">Kelola pengajuan magang kamu di sini</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => loadInternshipData(userEmail)}
                  className="p-2 rounded-xl border-2 border-[#E5EAF1] hover:border-[#005FCC] transition-colors"
                  title="Refresh"
                >
                  <RefreshCw className="w-5 h-5 text-[#6B7280]" />
                </button>
                {!internshipData?.company_name && (
                  <button
                    onClick={() => setShowForm(!showForm)}
                    className="px-6 py-3 bg-gradient-to-r from-[#005FCC] to-[#0EA5E9] text-white rounded-xl font-bold hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
                  >
                    <Upload className="w-5 h-5" />
                    Ajukan Magang
                  </button>
                )}
              </div>
            </div>

            {/* Status Card */}
            {internshipData?.company_name && (
              <div className="bg-white rounded-2xl shadow-lg p-8 border border-[#E5EAF1] mb-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#0EA5E9] to-[#005FCC] rounded-xl flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1F2937]">{internshipData.company_name}</h3>
                      <p className="text-[#6B7280]">{internshipData.position}</p>
                    </div>
                  </div>
                  <div className={`flex items-center gap-2 px-4 py-2 rounded-full border ${getStatusColor(internshipData.status)}`}>
                    {getStatusIcon(internshipData.status)}
                    <span className="font-semibold">{getStatusLabel(internshipData.status)}</span>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex items-center gap-3 p-4 bg-[#F5F7FA] rounded-xl">
                    <Calendar className="w-5 h-5 text-[#005FCC]" />
                    <div>
                      <p className="text-xs text-[#6B7280]">Tanggal Mulai</p>
                      <p className="font-semibold text-[#1F2937]">
                        {internshipData.start_date
                          ? new Date(internshipData.start_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
                          : '—'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-[#F5F7FA] rounded-xl">
                    <Calendar className="w-5 h-5 text-[#005FCC]" />
                    <div>
                      <p className="text-xs text-[#6B7280]">Tanggal Selesai</p>
                      <p className="font-semibold text-[#1F2937]">
                        {internshipData.end_date
                          ? new Date(internshipData.end_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
                          : '—'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Dokumen */}
                {internshipData.documents?.urls?.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-[#E5EAF1]">
                    <p className="text-sm font-semibold text-[#1F2937] mb-3">Dokumen yang Diupload:</p>
                    <div className="space-y-2">
                      {internshipData.documents.names.map((name: string, i: number) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-[#F5F7FA] rounded-lg">
                          <FileText className="w-5 h-5 text-[#005FCC]" />
                          <span className="text-sm text-[#1F2937] flex-1">{name}</span>
                          {internshipData.documents.urls[i] && (
                            <a
                              href={internshipData.documents.urls[i]}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-[#005FCC] hover:underline"
                            >
                              Lihat
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Nilai & Feedback */}
                {internshipData.score != null && (
                  <div className="mt-6 pt-6 border-t border-[#E5EAF1]">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-sm font-semibold text-[#1F2937] mb-2">Nilai:</p>
                        <div className="flex items-end gap-2">
                          <div className="text-3xl font-bold text-[#0EA5E9]">{internshipData.score}</div>
                          <div className="text-sm text-[#6B7280] mb-1">/ 100</div>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#1F2937] mb-2">Feedback Dosen:</p>
                        <p className="text-sm text-[#6B7280]">{internshipData.feedback || '-'}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tombol edit jika rejected */}
                {internshipData.status === 'rejected' && (
                  <div className="mt-6 pt-6 border-t border-[#E5EAF1]">
                    <button
                      onClick={() => setShowForm(true)}
                      className="px-6 py-3 bg-gradient-to-r from-[#005FCC] to-[#0EA5E9] text-white rounded-xl font-bold hover:shadow-lg transition-all flex items-center gap-2"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Ajukan Ulang
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Empty state */}
            {!internshipData?.company_name && !showForm && (
              <div className="bg-white rounded-2xl shadow-lg p-16 border border-[#E5EAF1] text-center">
                <div className="w-20 h-20 bg-[#0EA5E9]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-10 h-10 text-[#005FCC]" />
                </div>
                <h3 className="text-xl font-bold text-[#1F2937] mb-2">Belum Ada Pengajuan</h3>
                <p className="text-[#6B7280] mb-6">Kamu belum mengajukan magang. Klik tombol di atas untuk mulai.</p>
              </div>
            )}

            {/* Form Pengajuan */}
            {showForm && (
              <div className="bg-white rounded-2xl shadow-lg p-8 border border-[#E5EAF1]">
                <h3 className="text-2xl font-bold text-[#1F2937] mb-6">Form Pengajuan Magang</h3>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                        Nama Perusahaan
                      </label>
                      <input
                        type="text"
                        value={companyName}
                        onChange={e => setCompanyName(e.target.value)}
                        placeholder="PT. Contoh Indonesia"
                        required
                        className="w-full px-4 py-3 border-2 border-[#E5EAF1] rounded-xl focus:border-[#005FCC] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                        Posisi
                      </label>
                      <input
                        type="text"
                        value={position}
                        onChange={e => setPosition(e.target.value)}
                        placeholder="Frontend Developer"
                        required
                        className="w-full px-4 py-3 border-2 border-[#E5EAF1] rounded-xl focus:border-[#005FCC] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                        Tanggal Mulai
                      </label>
                      <input
                        type="date"
                        value={startDate}
                        onChange={e => setStartDate(e.target.value)}
                        required
                        className="w-full px-4 py-3 border-2 border-[#E5EAF1] rounded-xl focus:border-[#005FCC] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                        Tanggal Selesai
                      </label>
                      <input
                        type="date"
                        value={endDate}
                        onChange={e => setEndDate(e.target.value)}
                        required
                        className="w-full px-4 py-3 border-2 border-[#E5EAF1] rounded-xl focus:border-[#005FCC] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Upload Files */}
                  <div>
                    <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                      Upload Dokumen (PDF/DOCX, Max 12MB)
                    </label>
                    <div className="border-2 border-dashed border-[#E5EAF1] rounded-xl p-8 text-center hover:border-[#005FCC] transition-colors">
                      <input
                        type="file"
                        multiple
                        accept=".pdf,.docx"
                        onChange={handleFileChange}
                        className="hidden"
                        id="file-upload"
                      />
                      <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center gap-3">
                        <div className="w-16 h-16 bg-[#0EA5E9]/10 rounded-full flex items-center justify-center">
                          <Upload className="w-8 h-8 text-[#005FCC]" />
                        </div>
                        <div>
                          <p className="text-[#1F2937] font-semibold">Klik untuk upload file</p>
                          <p className="text-sm text-[#6B7280] mt-1">PDF atau DOCX, maksimal 12MB per file</p>
                        </div>
                      </label>
                    </div>

                    {files.length > 0 && (
                      <div className="mt-4 space-y-2">
                        {files.map((file, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-[#F5F7FA] rounded-lg">
                            <div className="flex items-center gap-3">
                              <FileCheck className="w-5 h-5 text-[#005FCC]" />
                              <div>
                                <p className="text-sm font-medium text-[#1F2937]">{file.name}</p>
                                <p className="text-xs text-[#6B7280]">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFile(index)}
                              className="text-red-500 hover:text-red-700 transition-colors"
                            >
                              <X className="w-5 h-5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="submit"
                      disabled={loading || uploadLoading}
                      className="flex-1 py-4 bg-gradient-to-r from-[#005FCC] to-[#0EA5E9] text-white rounded-xl font-bold hover:shadow-xl hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2"
                    >
                      {loading || uploadLoading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          {uploadLoading ? 'Uploading...' : 'Mengirim...'}
                        </>
                      ) : (
                        <>
                          <FileText className="w-5 h-5" />
                          Kirim Pengajuan
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="px-6 py-4 border-2 border-[#E5EAF1] text-[#1F2937] rounded-xl font-bold hover:border-[#005FCC] transition-colors"
                    >
                      Batal
                    </button>
                  </div>
                </form>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}