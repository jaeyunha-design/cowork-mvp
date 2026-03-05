'use client'

export type TabId = 'document' | 'data' | 'board' | 'brainstorm'

interface Tab {
  id: TabId
  label: string
  icon: string
  available: boolean
}

const TABS: Tab[] = [
  { id: 'document',   label: '문서',          icon: '📄', available: true },
  { id: 'data',       label: '데이터',        icon: '📊', available: false },
  { id: 'board',      label: '프로젝트 보드', icon: '🗂️', available: false },
  { id: 'brainstorm', label: '브레인스토밍',  icon: '🧠', available: false },
]

interface TabNavProps {
  activeTab: TabId
  onChange: (tab: TabId) => void
}

export default function TabNav({ activeTab, onChange }: TabNavProps) {
  return (
    <nav className="flex items-center px-4 border-b border-gray-100 bg-white">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`
            relative flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium transition-colors
            ${
              activeTab === tab.id
                ? 'text-brand-600 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-brand-500'
                : tab.available
                ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                : 'text-gray-400 cursor-default'
            }
          `}
          disabled={!tab.available}
          title={!tab.available ? '준비 중' : undefined}
        >
          <span className="text-base leading-none">{tab.icon}</span>
          <span>{tab.label}</span>
          {!tab.available && (
            <span className="text-[10px] bg-gray-100 text-gray-400 px-1.5 py-0.5 rounded-full font-normal leading-none">
              준비 중
            </span>
          )}
        </button>
      ))}
    </nav>
  )
}
