'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import * as Y from 'yjs'
import { WebsocketProvider } from 'y-websocket'
import { getRandomColor, generateUserId, type Workspace } from '@/types'
import TopBar from '@/components/layout/TopBar'
import TabNav, { type TabId } from '@/components/layout/TabNav'
import DocumentTab from '@/components/editor/DocumentTab'
import AIChatPanel from '@/components/ai/AIChatPanel'
import PlaceholderTab from '@/components/layout/PlaceholderTab'

export default function WorkspacePage() {
  const params = useParams()
  const router = useRouter()
  const workspaceId = params.id as string

  const [workspace, setWorkspace] = useState<Workspace | null>(null)
  const [activeTab, setActiveTab] = useState<TabId>('document')
  const [aiPanelOpen, setAiPanelOpen] = useState(true)

  // Yjs 상태
  const [ydoc] = useState(() => new Y.Doc())
  const [provider, setProvider] = useState<WebsocketProvider | null>(null)
  const [currentUser] = useState(() => ({
    id: generateUserId(),
    name: `사용자 ${Math.floor(Math.random() * 100)}`,
    color: getRandomColor(),
  }))

  // 워크스페이스 로드
  useEffect(() => {
    const all = JSON.parse(localStorage.getItem('workspaces') || '{}')
    if (all[workspaceId]) {
      setWorkspace(all[workspaceId])
    } else {
      // 워크스페이스가 없으면 자동 생성 (초대 링크로 접속한 경우)
      const newWs: Workspace = {
        id: workspaceId,
        name: `워크스페이스`,
        invite_code: Math.random().toString(36).substring(2, 9).toUpperCase(),
        created_at: new Date().toISOString(),
      }
      all[workspaceId] = newWs
      localStorage.setItem('workspaces', JSON.stringify(all))
      setWorkspace(newWs)
    }
  }, [workspaceId])

  // Yjs WebSocket 연결
  useEffect(() => {
    const wsUrl = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:1234'
    
    const wsProvider = new WebsocketProvider(
      wsUrl,
      workspaceId, // 룸 이름 = workspace ID
      ydoc,
      {
        connect: true,
        // 연결 실패 시 조용히 로컬 모드로 동작
        WebSocketPolyfill: undefined,
      }
    )

    // Awareness에 현재 유저 정보 설정
    wsProvider.awareness.setLocalStateField('user', currentUser)

    wsProvider.on('status', ({ status }: { status: string }) => {
      console.log('[Yjs] WebSocket status:', status)
    })

    setProvider(wsProvider)

    return () => {
      wsProvider.awareness.setLocalState(null)
      wsProvider.destroy()
    }
  }, [workspaceId, ydoc, currentUser])

  if (!workspace) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full" />
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-white">
      {/* 상단 TopBar */}
      <TopBar
        workspace={workspace}
        provider={provider}
        currentUser={currentUser}
        aiPanelOpen={aiPanelOpen}
        onToggleAiPanel={() => setAiPanelOpen((v) => !v)}
      />

      {/* 탭 네비게이션 */}
      <TabNav activeTab={activeTab} onChange={setActiveTab} />

      {/* 메인 영역 */}
      <div className="flex flex-1 overflow-hidden">
        {/* 메인 캔버스 */}
        <main className="flex-1 overflow-auto">
          {activeTab === 'document' && provider && (
            <DocumentTab
              workspaceId={workspaceId}
              ydoc={ydoc}
              provider={provider}
              currentUser={currentUser}
            />
          )}
          {activeTab === 'data' && (
            <PlaceholderTab
              title="데이터"
              description="스프레드시트, 차트, 데이터베이스 뷰"
              icon="📊"
            />
          )}
          {activeTab === 'board' && (
            <PlaceholderTab
              title="프로젝트 보드"
              description="칸반 보드, 태스크 관리, 스프린트"
              icon="🗂️"
            />
          )}
          {activeTab === 'brainstorm' && (
            <PlaceholderTab
              title="브레인스토밍"
              description="화이트보드, 마인드맵, 스티커 메모"
              icon="🧠"
            />
          )}
        </main>

        {/* 우측 AI 패널 */}
        {aiPanelOpen && (
          <AIChatPanel
            workspaceId={workspaceId}
            ydoc={ydoc}
            onClose={() => setAiPanelOpen(false)}
          />
        )}
      </div>
    </div>
  )
}
