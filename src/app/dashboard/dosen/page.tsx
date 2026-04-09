// src/app/dashboard/dosen/page.tsx

'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  Building2, 
  LogOut,
  CheckCircle2,
  Clock,
  XCircle,
  Award,
  MessageSquare,
  Save,
  X
} from 'lucide-react'

export default function DosenDashboard() {
  const router = useRouter()
  const [userEmail, setUserEmail] = useState('')
  const [allData, setAllData] = useState<any[]>([])
  const [selectedStudent, setSelectedStudent] = useState<any>(null)
  const [score, setScore] = useState('')
  const [feedback, setFeedback] = useState('')
  const [newStatus, setNewStatus] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const email = document.cookie
      .split('; ')
      .find(row => row.startsWith('userEmail='))
      ?.split('=')[1]
    
    if (email) {
      setUserEmail(email)
      loadAllData()
    }
  }, [])

  const loadAllData = async () => {
    try {
      const res = await fetch('/api/crud?role=mahasiswa')
      const result = await res.json()
      
      if (result.success && result.data) {
        const data = Array.isArray(result.data) ? result.data : [result.data]
        setAllData(data.filter((d: any) => d.company_name))
      }
    } catch (error) {
      console.error('Error loading data:', error)
    }
  }

  const handleSelectStudent = (student: any) => {
    setSelectedStudent(student)
    setScore(student.score?.toString() || '')
    setFeedback(student.feedback || '')
    setNewStatus(student.status || 'pending')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('/api/crud', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: selectedStudent.id,
          status: newStatus,
          score: score ? parseInt(score) : null,
          feedback: feedback
        })
      })

      const result = await res.json()
      
      if (result.success) {
        alert('Penilaian berhasil disimpan!')
        setSelectedStudent(null)
        loadAllData()
      } else {
        alert('Gagal menyimpan penilaian')
      }
    } catch (error) {
      console.error('Submit error:', error)
      alert('Terjadi kesalahan')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    document.cookie = 'isLoggedIn=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT'
    document.cookie = 'userRole=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT'
    document.cookie = 'userEmail=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT'
    router.push('/login')
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-700 border-green-200'
      case 'rejected': return 'bg-red-100 text-red-700 border-red-200'
      default: return 'bg-yellow-100 text-yellow-700 border-yellow-200'
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      {/* Navbar */}
      <nav className="bg-[#003B7A] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#0EA5E9] to-[#005FCC] rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">UBSI Gang</h1>
              <p className="text-xs text-[#0EA5E9]">Dashboard Dosen</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-semibold">Dosen</p>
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
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-[#1F2937]">Penilaian Magang</h2>
          <p className="text-[#6B7280] mt-1">Kelola approval dan beri nilai mahasiswa</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* List Mahasiswa */}
          <div className="bg-white rounded-2xl shadow-lg border border-[#E5EAF1]">
            <div className="p-6 border-b border-[#E5EAF1]">
              <h3 className="text-xl font-bold text-[#1F2937]">Daftar Mahasiswa</h3>
            </div>
            
            <div className="divide-y divide-[#E5EAF1] max-h-[600px] overflow-y-auto">
              {allData.map((student, index) => (
                <div
                  key={index}
                  onClick={() => handleSelectStudent(student)}
                  className={`p-6 cursor-pointer transition-colors ${
                    selectedStudent?.id === student.id ? 'bg-[#0EA5E9]/5' : 'hover:bg-[#F5F7FA]'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-bold text-[#1F2937]">{student.name}</h4>
                      <p className="text-sm text-[#6B7280]">{student.email}</p>
                    </div>
                    <div className={`flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold ${getStatusColor(student.status)}`}>
                      {student.status}
                    </div>
                  </div>
                  
                  <div className="space-y-1 text-sm">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-[#6B7280]" />
                      <span className="text-[#1F2937]">{student.company_name}</span>
                    </div>
                    <div className="text-[#6B7280]">{student.position}</div>
                    {student.score && (
                      <div className="flex items-center gap-2 mt-2">
                        <Award className="w-4 h-4 text-[#0EA5E9]" />
                        <span className="font-semibold text-[#0EA5E9]">Nilai: {student.score}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form Penilaian */}
          <div className="bg-white rounded-2xl shadow-lg border border-[#E5EAF1]">
            {selectedStudent ? (
              <form onSubmit={handleSubmit}>
                <div className="p-6 border-b border-[#E5EAF1]">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-[#1F2937]">Form Penilaian</h3>
                    <button
                      type="button"
                      onClick={() => setSelectedStudent(null)}
                      className="text-[#6B7280] hover:text-[#1F2937]"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="p-6 space-y-6">
                  {/* Student Info */}
                  <div className="p-4 bg-[#F5F7FA] rounded-xl">
                    <div className="font-bold text-[#1F2937] mb-1">{selectedStudent.name}</div>
                    <div className="text-sm text-[#6B7280] mb-2">{selectedStudent.email}</div>
                    <div className="text-sm">
                      <div className="text-[#1F2937]">{selectedStudent.company_name}</div>
                      <div className="text-[#6B7280]">{selectedStudent.position}</div>
                    </div>
                  </div>

                  {/* Status */}
                  <div>
                    <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                      Status Approval
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {['pending', 'approved', 'rejected'].map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setNewStatus(status)}
                          className={`py-3 rounded-xl font-semibold transition-all ${
                            newStatus === status
                              ? 'bg-gradient-to-r from-[#005FCC] to-[#0EA5E9] text-white shadow-lg'
                              : 'bg-[#F5F7FA] text-[#6B7280] hover:bg-[#E5EAF1]'
                          }`}
                        >
                          {status === 'pending' && <Clock className="w-4 h-4 mx-auto mb-1" />}
                          {status === 'approved' && <CheckCircle2 className="w-4 h-4 mx-auto mb-1" />}
                          {status === 'rejected' && <XCircle className="w-4 h-4 mx-auto mb-1" />}
                          <div className="text-xs capitalize">{status}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Score */}
                  <div>
                    <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                      Nilai (0-100)
                    </label>
                    <div className="relative">
                      <Award className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7280]" />
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={score}
                        onChange={(e) => setScore(e.target.value)}
                        placeholder="Masukkan nilai"
                        className="w-full pl-12 pr-4 py-3 border-2 border-[#E5EAF1] rounded-xl focus:border-[#005FCC] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Feedback */}
                  <div>
                    <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                      Feedback
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-[#6B7280]" />
                      <textarea
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="Tulis feedback untuk mahasiswa..."
                        rows={4}
                        className="w-full pl-12 pr-4 py-3 border-2 border-[#E5EAF1] rounded-xl focus:border-[#005FCC] focus:outline-none transition-colors resize-none"
                      />
                    </div>
                  </div>

                  {/* Documents */}
                  {selectedStudent.documents?.urls?.length > 0 && (
                    <div>
                      <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                        Dokumen
                      </label>
                      <div className="space-y-2">
                        {selectedStudent.documents.names.map((name: string, i: number) => (
                          <a
                            key={i}
                            href={selectedStudent.documents.urls[i]}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 p-3 bg-[#F5F7FA] rounded-lg hover:bg-[#E5EAF1] transition-colors"
                          >
                            <div className="w-8 h-8 bg-[#0EA5E9]/10 rounded-lg flex items-center justify-center">
                              <Award className="w-4 h-4 text-[#005FCC]" />
                            </div>
                            <span className="text-sm text-[#1F2937] flex-1">{name}</span>
                            <span className="text-xs text-[#005FCC] font-semibold">Lihat →</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-gradient-to-r from-[#005FCC] to-[#0EA5E9] text-white rounded-xl font-bold hover:shadow-xl hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2"
                  >
                    <Save className="w-5 h-5" />
                    {loading ? 'Menyimpan...' : 'Simpan Penilaian'}
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-12 text-center">
                <div className="w-16 h-16 bg-[#F5F7FA] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-[#6B7280]" />
                </div>
                <p className="text-[#6B7280]">Pilih mahasiswa untuk memberi penilaian</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}