'use client'

import { useCallback, useRef } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Collaboration from '@tiptap/extension-collaboration'
import CollaborationCursor from '@tiptap/extension-collaboration-cursor'
import Underline from '@tiptap/extension-underline'
import Placeholder from '@tiptap/extension-placeholder'
import * as Y from 'yjs'
import { WebsocketProvider } from 'y-websocket'
import EditorToolbar from './EditorToolbar'

interface DocumentTabProps {
  workspaceId: string
  ydoc: Y.Doc
  provider: WebsocketProvider
  currentUser: { id: string; name: string; color: string }
}

export default function DocumentTab({
  workspaceId,
  ydoc,
  provider,
  currentUser,
}: DocumentTabProps) {
  const saveTimerRef = useRef<NodeJS.Timeout | null>(null)
  const lastSavedRef = useRef<string>('')

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        history: false,
      }),
      Underline,
      Collaboration.configure({
        document: ydoc,
      }),
      CollaborationCursor.configure({
        provider,
        user: {
          name: currentUser.name,
          color: currentUser.color,
        },
      }),
      Placeholder.configure({
        placeholder: '여기에 내용을 작성하세요... (마크다운 단축키 지원)',
      }),
    ],
    editorProps: {
      attributes: {
        class: 'tiptap-editor outline-none min-h-full px-0 py-0',
      },
    },
    onUpdate: ({ editor }) => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
      saveTimerRef.current = setTimeout(() => {
        autoSave(editor.getHTML())
      }, 2000)
    },
  })

  const autoSave = useCallback(
    async (content: string) => {
      if (content === lastSavedRef.current) return
      lastSavedRef.current = content
      localStorage.setItem(
        `doc_${workspaceId}`,
        JSON.stringify({ content, savedAt: new Date().toISOString() })
      )
    },
    [workspaceId]
  )

  return (
    <div className="h-full flex flex-col bg-white">
      <EditorToolbar editor={editor} />
      <div className="flex-1 overflow-auto">
        <div className="max-w-3xl mx-auto px-8 py-12">
          <EditorContent editor={editor} className="min-h-[calc(100vh-200px)]" />
        </div>
      </div>
      <div className="flex items-center justify-end px-4 py-1.5 border-t border-gray-50 bg-white">
        <span className="text-xs text-gray-300">자동 저장</span>
      </div>
    </div>
  )
}
