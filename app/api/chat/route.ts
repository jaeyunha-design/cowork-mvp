// app/api/chat/route.ts
import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

export async function POST(req: NextRequest) {
  try {
    const { messages, documentContext } = await req.json()

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Invalid messages' }, { status: 400 })
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: 'Anthropic API key not configured. .env.local에 ANTHROPIC_API_KEY를 설정해주세요.' },
        { status: 500 }
      )
    }

    // 문서 컨텍스트를 시스템 프롬프트에 포함
    const systemPrompt = `당신은 협업 워크스페이스의 AI 어시스턴트입니다. 팀이 문서 작성, 아이디어 정리, 분석 등 다양한 작업을 효율적으로 수행할 수 있도록 돕습니다.

응답 스타일:
- 명확하고 간결하게 답변합니다
- 코드나 구조화된 내용은 마크다운을 활용합니다
- 필요시 단계별 설명을 제공합니다
- 한국어로 기본 응답합니다

${documentContext ? `\n현재 문서 내용 (참고용):\n---\n${documentContext.slice(0, 3000)}\n---` : ''}`

    // 스트리밍 응답
    const stream = await anthropic.messages.create({
      model: 'claude-opus-4-6',
      max_tokens: 2048,
      system: systemPrompt,
      messages: messages.map((m: { role: string; content: string }) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
      stream: true,
    })

    // ReadableStream으로 클라이언트에 스트리밍
    const encoder = new TextEncoder()
    const readable = new ReadableStream({
      async start(controller) {
        for await (const chunk of stream) {
          if (
            chunk.type === 'content_block_delta' &&
            chunk.delta.type === 'text_delta'
          ) {
            const text = chunk.delta.text
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text })}\n\n`))
          }
          if (chunk.type === 'message_stop') {
            controller.enqueue(encoder.encode('data: [DONE]\n\n'))
            controller.close()
          }
        }
      },
    })

    return new Response(readable, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
      },
    })
  } catch (error: any) {
    console.error('[AI Chat Error]', error)
    return NextResponse.json(
      { error: error.message || 'AI 응답 생성 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
