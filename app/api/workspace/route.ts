// app/api/workspace/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { generateInviteCode } from '@/types'

// POST /api/workspace - 워크스페이스 생성
export async function POST(req: NextRequest) {
  try {
    const { name } = await req.json()
    if (!name?.trim()) {
      return NextResponse.json({ error: '이름을 입력해주세요' }, { status: 400 })
    }

    const id = Math.random().toString(36).substring(2, 10)
    const invite_code = generateInviteCode()

    // Supabase가 설정된 경우 저장
    const isSupabaseConfigured =
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_URL !== 'https://placeholder.supabase.co'

    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('workspaces')
        .insert({ id, name: name.trim(), invite_code })
        .select()
        .single()

      if (error) throw error
      return NextResponse.json(data)
    }

    // Supabase 미설정 시 메모리 응답
    return NextResponse.json({ id, name: name.trim(), invite_code, created_at: new Date().toISOString() })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

// GET /api/workspace?invite_code=XXX
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const invite_code = searchParams.get('invite_code')

  if (!invite_code) {
    return NextResponse.json({ error: 'invite_code required' }, { status: 400 })
  }

  try {
    const { data, error } = await supabase
      .from('workspaces')
      .select('*')
      .eq('invite_code', invite_code)
      .single()

    if (error) throw error
    return NextResponse.json(data)
  } catch {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }
}
