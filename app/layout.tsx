// app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CoWork — 실시간 협업 워크스페이스',
  description: '팀과 함께 실시간으로 문서 작성, AI 어시스턴트 내장',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
