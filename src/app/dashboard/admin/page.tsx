// src/app/dashboard/admin/page.tsx

'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  Building2,
  Users,
  FileCheck,
  TrendingUp,
  LogOut,
  CheckCircle2,
  Clock,
  XCircle,
  Award,
  Trash2,
  RefreshCw,
  AlertTriangle,
  Loader2,
  X,
} from 'lucide-react'

// ── Toast ─────────────────────────────────────────────────────────────────────
type ToastType = 'success' | 'error' | 'info'
interface Toast { id: number; message: string; type: ToastType }

function ToastContainer({ toasts, remove }: { toasts: Toast[]; remove: (id: number) => void }) {
  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-2">
      {toasts.map(t => (
        <div
          key={t.id}
          className={`flex items-center gap-3 px-5 py-3 rounded-xl shadow-lg text-white text-sm font-medium
            ${t.type === 'success' ? 'bg-green-500' : t.type === 'error' ? 'bg-red-500' : 'bg-[#005FCC]'}`}
        >
          <span>{t.message}</span>
          <button onClick={() => remove(t.id)}><X className="w-4 h-4" /></button>
        </div>
      ))}
    </div>
  )
}

// ── Confirm Dialog ────────────────────────────────────────────────────────────
interface ConfirmDialogProps {
  open: boolean
  title: string
  message: string
  onConfirm: () => void
  onCancel: () => void
}

function ConfirmDialog({ open, title, message, onConfirm, onCancel }: ConfirmDialogProps) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full mx-4">
        <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-7 h-7 text-red-500" />
        </div>
        <h4 className="text-xl font-bold text-[#1F2937] text-center mb-2">{title}</h4>
        <p className="text-[#6B7280] text-center text-sm mb-6">{message}</p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-3 border-2 border-[#E5EAF1] rounded-xl font-semibold text-[#1F2937] hover:border-[#005FCC] transition-colors"
          >
            Batal
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3 rounded-xl font-semibold text-white bg-red-500 hover:bg-red-600 transition-colors"
          >
            Ya, Hapus
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const router = useRouter()

  const [userEmail, setUserEmail] = useState('')
  const [allData, setAllData] = useState<any[]>([])
  const [pageLoading, setPageLoading] = useState(true)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [deletingAll, setDeletingAll] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])
  const [confirm, setConfirm] = useState<{
    open: boolean; title: string; message: string; onConfirm: () => void
  }>({ open: false, title: '', message: '', onConfirm: () => {} })

  const stats = {
    total: allData.length,
    pending: allData.filter(d => !d.status || d.status === 'pending').length,
    approved: allData.filter(d => d.status === 'approved').length,
    rejected: allData.filter(d => d.status === 'rejected').length,
  }

  // ── Toast helpers ──────────────────────────────────────────────────────────
  const addToast = (message: string, type: ToastType = 'info') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000)
  }
  const removeToast = (id: number) => setToasts(prev => prev.filter(t => t.id !== id))

  // ── Load ───────────────────────────────────────────────────────────────────
  useEffect(() => {
    const email = document.cookie
      .split('; ')
      .find(row => row.startsWith('userEmail='))
      ?.split('=')[1]

    if (!email) { router.push('/login'); return }
    setUserEmail(decodeURIComponent(email))
    loadAllData()
  }, [])

  const loadAllData = async () => {
    setPageLoading(true)
    try {
      const res = await fetch('/api/crud?role=mahasiswa')
      const result = await res.json()
      if (result.success) {
        const data = Array.isArray(result.data) ? result.data : result.data ? [result.data] : []
        setAllData(data)
      } else {
        addToast(result.error || 'Gagal memuat data', 'error')
      }
    } catch (error) {
      console.error('[loadAllData]', error)
      addToast('Gagal terhubung ke server', 'error')
    } finally {
      setPageLoading(false)
    }
  }

  // ── Delete one ─────────────────────────────────────────────────────────────
  const confirmDeleteOne = (item: any) => {
    setConfirm({
      open: true,
      title: 'Hapus Data?',
      message: `Data magang "${item.name || item.email}" akan dihapus permanen.`,
      onConfirm: () => {
        setConfirm(c => ({ ...c, open: false }))
        deleteOne(item.id)
      },
    })
  }

  const deleteOne = async (id: string) => {
    setDeletingId(id)
    try {
      const res = await fetch(`/api/crud?id=${id}`, { method: 'DELETE' })
      const result = await res.json()
      if (result.success) {
        setAllData(prev => prev.filter(d => d.id !== id))
        addToast('Data berhasil dihapus', 'success')
      } else {
        addToast(result.error || 'Gagal menghapus data', 'error')
      }
    } catch (error) {
      console.error('[deleteOne]', error)
      addToast('Terjadi kesalahan saat menghapus', 'error')
    } finally {
      setDeletingId(null)
    }
  }

  // ── Delete all ─────────────────────────────────────────────────────────────
  const confirmDeleteAll = () => {
    if (allData.length === 0) return
    setConfirm({
      open: true,
      title: 'Hapus Semua Data?',
      message: `Semua ${allData.length} data mahasiswa akan dihapus permanen. Tindakan ini tidak bisa dibatalkan.`,
      onConfirm: () => {
        setConfirm(c => ({ ...c, open: false }))
        deleteAll()
      },
    })
  }

  const deleteAll = async () => {
    setDeletingAll(true)
    const ids = allData.map(d => d.id)
    let successCount = 0
    let failCount = 0

    await Promise.all(
      ids.map(async (id) => {
        try {
          const res = await fetch(`/api/crud?id=${id}`, { method: 'DELETE' })
          const result = await res.json()
          if (result.success) successCount++
          else failCount++
        } catch {
          failCount++
        }
      })
    )

    setDeletingAll(false)

    if (failCount === 0) {
      setAllData([])
      addToast(`${successCount} data berhasil dihapus semua`, 'success')
    } else {
      addToast(`${successCount} berhasil, ${failCount} gagal dihapus`, 'error')
      await loadAllData()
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

  // ── Helpers ────────────────────────────────────────────────────────────────
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-700 border-green-200'
      case 'rejected': return 'bg-red-100 text-red-700 border-red-200'
      default: return 'bg-yellow-100 text-yellow-700 border-yellow-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle2 className="w-4 h-4" />
      case 'rejected': return <XCircle className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'approved': return 'Disetujui'
      case 'rejected': return 'Ditolak'
      default: return 'Menunggu'
    }
  }

  const formatDate = (dateStr: string) =>
    dateStr
      ? new Date(dateStr).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
      : '-'

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <ToastContainer toasts={toasts} remove={removeToast} />
      <ConfirmDialog
        open={confirm.open}
        title={confirm.title}
        message={confirm.message}
        onConfirm={confirm.onConfirm}
        onCancel={() => setConfirm(c => ({ ...c, open: false }))}
      />

      {/* Navbar */}
      <nav className="bg-[#003B7A] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#0EA5E9] to-[#005FCC] rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">UBSI Gang</h1>
              <p className="text-xs text-[#0EA5E9]">Dashboard Admin</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-semibold">Admin</p>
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
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-[#1F2937]">Dashboard Monitoring</h2>
            <p className="text-[#6B7280] mt-1">Monitor semua aktivitas magang mahasiswa</p>
          </div>
          <button
            onClick={loadAllData}
            disabled={pageLoading}
            className="p-2 rounded-xl border-2 border-[#E5EAF1] hover:border-[#005FCC] transition-colors disabled:opacity-50"
            title="Refresh"
          >
            <RefreshCw className={`w-5 h-5 text-[#6B7280] ${pageLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Mahasiswa', value: stats.total, icon: <Users className="w-6 h-6 text-[#0EA5E9]" />, bg: 'bg-[#0EA5E9]/10', extra: <TrendingUp className="w-5 h-5 text-[#0EA5E9]" /> },
            { label: 'Menunggu',        value: stats.pending,  icon: <Clock className="w-6 h-6 text-yellow-600" />, bg: 'bg-yellow-100' },
            { label: 'Disetujui',       value: stats.approved, icon: <CheckCircle2 className="w-6 h-6 text-green-600" />, bg: 'bg-green-100' },
            { label: 'Ditolak',         value: stats.rejected, icon: <XCircle className="w-6 h-6 text-red-600" />, bg: 'bg-red-100' },
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-lg p-6 border border-[#E5EAF1]">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${s.bg} rounded-xl flex items-center justify-center`}>
                  {s.icon}
                </div>
                {s.extra}
              </div>
              <div className="text-3xl font-bold text-[#1F2937] mb-1">{s.value}</div>
              <div className="text-sm text-[#6B7280]">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-lg border border-[#E5EAF1] overflow-hidden">
          <div className="p-6 border-b border-[#E5EAF1] flex items-center justify-between">
            <h3 className="text-xl font-bold text-[#1F2937]">Data Mahasiswa Magang</h3>
            <span className="text-sm text-[#6B7280]">{allData.length} data</span>
          </div>

          {pageLoading ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <Loader2 className="w-10 h-10 text-[#005FCC] animate-spin" />
              <p className="text-[#6B7280]">Memuat data...</p>
            </div>
          ) : allData.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-[#F5F7FA] rounded-full flex items-center justify-center mx-auto mb-4">
                <FileCheck className="w-8 h-8 text-[#6B7280]" />
              </div>
              <p className="text-[#6B7280]">Belum ada data mahasiswa</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#F5F7FA]">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-[#1F2937]">Mahasiswa</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-[#1F2937]">Perusahaan</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-[#1F2937]">Posisi</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-[#1F2937]">Periode</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-[#1F2937]">Status</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-[#1F2937]">Nilai</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-[#1F2937]">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5EAF1]">
                    {allData.map((item) => (
                      <tr key={item.id} className="hover:bg-[#F5F7FA] transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-semibold text-[#1F2937]">{item.name || '—'}</div>
                          <div className="text-sm text-[#6B7280]">{item.email}</div>
                        </td>
                        <td className="px-6 py-4 text-[#1F2937]">{item.company_name || '-'}</td>
                        <td className="px-6 py-4 text-[#1F2937]">{item.position || '-'}</td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-[#1F2937]">{formatDate(item.start_date)}</div>
                          <div className="text-sm text-[#6B7280]">{formatDate(item.end_date)}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-sm font-semibold ${getStatusColor(item.status || 'pending')}`}>
                            {getStatusIcon(item.status || 'pending')}
                            {getStatusLabel(item.status || 'pending')}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          {item.score != null ? (
                            <div className="flex items-center gap-2">
                              <Award className="w-4 h-4 text-[#0EA5E9]" />
                              <span className="font-semibold text-[#1F2937]">{item.score}</span>
                            </div>
                          ) : (
                            <span className="text-[#6B7280]">-</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={() => confirmDeleteOne(item)}
                            disabled={deletingId === item.id || deletingAll}
                            className="p-2 rounded-lg text-red-400 hover:text-red-600 hover:bg-red-50 transition-colors disabled:opacity-40"
                            title="Hapus data ini"
                          >
                            {deletingId === item.id
                              ? <Loader2 className="w-5 h-5 animate-spin" />
                              : <Trash2 className="w-5 h-5" />
                            }
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Footer — Hapus Semua */}
              <div className="px-6 py-4 border-t border-[#E5EAF1] flex items-center justify-between bg-[#FAFBFC]">
                <p className="text-sm text-[#6B7280]">
                  Total <span className="font-semibold text-[#1F2937]">{allData.length}</span> data mahasiswa
                </p>
                <button
                  onClick={confirmDeleteAll}
                  disabled={deletingAll || allData.length === 0}
                  className="flex items-center gap-2 px-5 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold transition-colors disabled:opacity-50 text-sm"
                >
                  {deletingAll
                    ? <><Loader2 className="w-4 h-4 animate-spin" /> Menghapus...</>
                    : <><Trash2 className="w-4 h-4" /> Hapus Semua</>
                  }
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}