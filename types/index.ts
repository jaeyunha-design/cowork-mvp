// types/index.ts

export interface Workspace {
  id: string
  name: string
  invite_code: string
  created_at: string
}

export interface Document {
  id: string
  workspace_id: string
  content: string | null
  updated_at: string
}

export interface UserProfile {
  id: string
  name: string
  color: string
  avatar?: string
}

export interface AwarenessUser {
  id: string
  name: string
  color: string
  cursor?: {
    anchor: number
    head: number
  }
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

// Figma 스타일 유저 컬러 팔레트
export const USER_COLORS = [
  '#FF6B6B', // 빨강
  '#4ECDC4', // 청록
  '#45B7D1', // 파랑
  '#96CEB4', // 민트
  '#FFEAA7', // 노랑
  '#DDA0DD', // 보라
  '#98D8C8', // 연두
  '#F7B731', // 주황
  '#A29BFE', // 라벤더
  '#FD79A8', // 핑크
]

export function getRandomColor(): string {
  return USER_COLORS[Math.floor(Math.random() * USER_COLORS.length)]
}

export function generateUserId(): string {
  return Math.random().toString(36).substring(2, 10)
}

export function generateInviteCode(): string {
  return Math.random().toString(36).substring(2, 9).toUpperCase()
}
