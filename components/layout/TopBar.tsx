'use client'

import { useEffect, useState } from 'react'
import { WebsocketProvider } from 'y-websocket'
import type { Workspace, AwarenessUser } from '@/types'

interface TopBarProps {
  workspace: Workspace
  provider: WebsocketProvider | null
  currentUser: { id: string; name: string; color: string }
  aiPanelOpen: boolean
  onToggleAiPanel: () => void
}

export default function TopBar({
  workspace,
  provider,
  currentUser,
  aiPanelOpen,
  onToggleAiPanel,
}: TopBarProps) {
  const [awarenessUsers, setAwarenessUsers] = useState<AwarenessUser[]>([])
  const [copied, setCopied] = useState(false)

  // Yjs Awareness에서 접속자 목록 구독
  useEffect(() => {
    if (!provider) return

    const updateUsers = () => {
      const states = provider.awareness.getStates()
      const users: AwarenessUser[] = []

      states.forEach((state, clientId) => {
        if (state?.user) {
          users.push({
            id: state.user.id,
            name: state.user.name,
            color: state.user.color,
          })
        }
      })

      setAwarenessUsers(users)
    }

    provider.awareness.on('change', updateUsers)
    updateUsers() // 초기 호출

    return () => {
      provider.awareness.off('change', updateUsers)
    }
  }, [provider])

  const copyInviteLink = () => {
    const url = `${window.location.origin}/workspace/${workspace.id}`
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  // 아바타 이니셜 생성
  const getInitials = (name: string) => {
    return name.slice(0, 2).toUpperCase()
  }

  return (
    <header className="h-12 flex items-center px-4 border-b border-gray-100 bg-white z-10 gap-3">
      {/* 로고 */}
      <div className="flex items-center gap-2 mr-2">
        <div className="w-6 h-6 bg-brand-500 rounded-lg flex items-center justify-center">
          <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <span className="text-sm font-semibold text-gray-900">CoWork</span>
      </div>

      {/* 워크스페이스 이름 */}
      <div className="flex items-center gap-1.5">
        <span className="text-sm text-gray-400">/</span>
        <span className="text-sm font-medium text-gray-700">{workspace.name}</span>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* 접속자 아바타들 (Figma 스타일) */}
      <div className="flex items-center -space-x-1.5">
        {awarenessUsers.slice(0, 6).map((user, idx) => (
          <div
            key={user.id}
            className="relative group"
            style={{ zIndex: awarenessUsers.length - idx }}
          >
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold border-2 border-white cursor-default shadow-sm transition-transform hover:scale-110 hover:z-50"
              style={{ backgroundColor: user.color }}
              title={user.name}
            >
              {getInitials(user.name)}
            </div>
            {/* Tooltip */}
            <div className="absolute top-9 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
              {user.name}
              {user.id === currentUser.id && <span className="text-gray-400 ml-1">(나)</span>}
            </div>
          </div>
        ))}
        {awarenessUsers.length > 6 && (
          <div className="w-7 h-7 rounded-full flex items-center justify-center bg-gray-200 text-gray-600 text-[10px] font-bold border-2 border-white shadow-sm">
            +{awarenessUsers.length - 6}
          </div>
        )}
      </div>

      {/* 구분선 */}
      <div className="w-px h-5 bg-gray-200 mx-1" />

      {/* 초대 링크 복사 */}
      <button
        onClick={copyInviteLink}
        className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
        title="초대 링크 복사"
      >
        {copied ? (
          <>
            <svg className="w-3.5 h-3.5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-green-600">복사됨!</span>
          </>
        ) : (
          <>
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
            초대하기
          </>
        )}
      </button>

      {/* AI 패널 토글 */}
      <button
        onClick={onToggleAiPanel}
        className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors ${
          aiPanelOpen
            ? 'bg-brand-50 text-brand-600 hover:bg-brand-100'
            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
        }`}
        title="AI 어시스턴트 패널 토글"
      >
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
        AI
      </button>
    </header>
  )
}
