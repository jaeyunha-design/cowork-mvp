'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { generateInviteCode } from '@/types'

export default function HomePage() {
  const router = useRouter()
  const [workspaceName, setWorkspaceName] = useState('')
  const [inviteLink, setInviteLink] = useState('')
  const [isCreating, setIsCreating] = useState(false)
  const [joinCode, setJoinCode] = useState('')

  const createWorkspace = async () => {
    if (!workspaceName.trim()) return
    setIsCreating(true)

    const id = Math.random().toString(36).substring(2, 10)
    const inviteCode = generateInviteCode()

    // Supabase 연결 전: localStorage에 임시 저장
    const workspace = {
      id,
      name: workspaceName,
      invite_code: inviteCode,
      created_at: new Date().toISOString(),
    }

    const existing = JSON.parse(localStorage.getItem('workspaces') || '{}')
    existing[id] = workspace
    localStorage.setItem('workspaces', JSON.stringify(existing))

    setIsCreating(false)
    router.push(`/workspace/${id}`)
  }

  const joinWorkspace = () => {
    const code = joinCode.trim().toUpperCase()
    if (!code) return

    // 로컬 워크스페이스에서 코드로 검색
    const all = JSON.parse(localStorage.getItem('workspaces') || '{}')
    const found = Object.values(all).find(
      (ws: any) => ws.invite_code === code
    ) as any

    if (found) {
      router.push(`/workspace/${found.id}`)
    } else {
      // 코드가 곧 workspace ID로도 동작하도록 폴백
      alert('해당 초대 코드를 찾을 수 없습니다. URL로 직접 접속해주세요.')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-brand-500 rounded-2xl mb-4 shadow-lg">
            <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">CoWork</h1>
          <p className="text-gray-500 mt-1 text-sm">팀과 함께, AI와 함께</p>
        </div>

        {/* Create Workspace Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-4">
          <h2 className="text-base font-semibold text-gray-800 mb-4">새 워크스페이스 만들기</h2>
          <div className="flex gap-2">
            <input
              type="text"
              value={workspaceName}
              onChange={(e) => setWorkspaceName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && createWorkspace()}
              placeholder="워크스페이스 이름"
              className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
            <button
              onClick={createWorkspace}
              disabled={isCreating || !workspaceName.trim()}
              className="px-4 py-2 bg-brand-500 text-white rounded-lg text-sm font-medium hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
            >
              {isCreating ? '생성 중...' : '시작하기'}
            </button>
          </div>
        </div>

        {/* Join Workspace Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4">초대 코드로 참여</h2>
          <div className="flex gap-2">
            <input
              type="text"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              onKeyDown={(e) => e.key === 'Enter' && joinWorkspace()}
              placeholder="초대 코드 입력 (예: AB12CD7)"
              className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent font-mono"
              maxLength={8}
            />
            <button
              onClick={joinWorkspace}
              disabled={!joinCode.trim()}
              className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              참여
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          MVP 버전 · Supabase 연결 시 데이터 영구 저장
        </p>
      </div>
    </div>
  )
}
