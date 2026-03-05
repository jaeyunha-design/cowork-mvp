'use client'

import { type Editor } from '@tiptap/react'

interface ToolbarProps {
  editor: Editor | null
}

interface ToolbarButton {
  icon: React.ReactNode
  title: string
  action: () => void
  isActive?: boolean
}

export default function EditorToolbar({ editor }: ToolbarProps) {
  if (!editor) return null

  const Divider = () => <div className="w-px h-5 bg-gray-200 mx-1" />

  const ToolBtn = ({
    icon, title, action, isActive
  }: {
    icon: React.ReactNode
    title: string
    action: () => void
    isActive?: boolean
  }) => (
    <button
      onMouseDown={(e) => {
        e.preventDefault() // 에디터 포커스 유지
        action()
      }}
      title={title}
      className={`p-1.5 rounded transition-colors text-sm ${
        isActive
          ? 'bg-brand-100 text-brand-700'
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
      }`}
    >
      {icon}
    </button>
  )

  return (
    <div className="flex items-center flex-wrap gap-0.5 px-4 py-2 border-b border-gray-100 bg-white sticky top-0 z-10">
      {/* Heading */}
      <select
        value={
          editor.isActive('heading', { level: 1 }) ? '1' :
          editor.isActive('heading', { level: 2 }) ? '2' :
          editor.isActive('heading', { level: 3 }) ? '3' : '0'
        }
        onChange={(e) => {
          const level = parseInt(e.target.value)
          if (level === 0) {
            editor.chain().focus().setParagraph().run()
          } else {
            editor.chain().focus().toggleHeading({ level: level as 1|2|3 }).run()
          }
        }}
        className="text-xs text-gray-600 border border-gray-200 rounded px-2 py-1 mr-1 focus:outline-none focus:ring-1 focus:ring-brand-300 bg-white"
      >
        <option value="0">본문</option>
        <option value="1">제목 1</option>
        <option value="2">제목 2</option>
        <option value="3">제목 3</option>
      </select>

      <Divider />

      {/* Text formatting */}
      <ToolBtn
        icon={<strong className="text-sm leading-none">B</strong>}
        title="굵게 (Ctrl+B)"
        action={() => editor.chain().focus().toggleBold().run()}
        isActive={editor.isActive('bold')}
      />
      <ToolBtn
        icon={<em className="text-sm leading-none">I</em>}
        title="기울임 (Ctrl+I)"
        action={() => editor.chain().focus().toggleItalic().run()}
        isActive={editor.isActive('italic')}
      />
      <ToolBtn
        icon={<span className="text-sm leading-none underline">U</span>}
        title="밑줄 (Ctrl+U)"
        action={() => editor.chain().focus().toggleUnderline().run()}
        isActive={editor.isActive('underline')}
      />
      <ToolBtn
        icon={<span className="text-sm leading-none line-through">S</span>}
        title="취소선"
        action={() => editor.chain().focus().toggleStrike().run()}
        isActive={editor.isActive('strike')}
      />
      <ToolBtn
        icon={<code className="text-xs leading-none font-mono bg-gray-100 px-1 rounded">{'<>'}</code>}
        title="인라인 코드"
        action={() => editor.chain().focus().toggleCode().run()}
        isActive={editor.isActive('code')}
      />

      <Divider />

      {/* Lists */}
      <ToolBtn
        icon={
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
          </svg>
        }
        title="글머리 기호 목록"
        action={() => editor.chain().focus().toggleBulletList().run()}
        isActive={editor.isActive('bulletList')}
      />
      <ToolBtn
        icon={
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        }
        title="번호 매기기 목록"
        action={() => editor.chain().focus().toggleOrderedList().run()}
        isActive={editor.isActive('orderedList')}
      />
      <ToolBtn
        icon={
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        }
        title="인용구"
        action={() => editor.chain().focus().toggleBlockquote().run()}
        isActive={editor.isActive('blockquote')}
      />
      <ToolBtn
        icon={
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        }
        title="코드 블록"
        action={() => editor.chain().focus().toggleCodeBlock().run()}
        isActive={editor.isActive('codeBlock')}
      />

      <Divider />

      {/* Undo/Redo */}
      <ToolBtn
        icon={
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
          </svg>
        }
        title="실행 취소 (Ctrl+Z)"
        action={() => editor.chain().focus().undo().run()}
      />
      <ToolBtn
        icon={
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 10H11a8 8 0 00-8 8v2M21 10l-6 6m6-6l-6-6" />
          </svg>
        }
        title="다시 실행 (Ctrl+Y)"
        action={() => editor.chain().focus().redo().run()}
      />
    </div>
  )
}
