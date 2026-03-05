# CoWork MVP

실시간 협업 워크스페이스 — Tiptap + Yjs + Claude AI

## 기술 스택

| 기술 | 역할 |
|------|------|
| Next.js 14 (App Router) | 프론트엔드 프레임워크 |
| TypeScript | 타입 안전성 |
| Tailwind CSS | UI 스타일링 |
| Tiptap | 리치 텍스트 에디터 |
| Yjs | CRDT 기반 실시간 동기화 |
| y-websocket | WebSocket 실시간 서버 |
| Supabase | DB + Auth (PostgreSQL) |
| Claude API (Anthropic) | AI 어시스턴트 |

---

## 빠른 시작

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경변수 설정

```bash
cp .env.local.example .env.local
```

`.env.local` 파일을 열고 다음을 설정하세요:

```env
# Supabase (https://supabase.com에서 프로젝트 생성 후)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Claude API (https://console.anthropic.com)
ANTHROPIC_API_KEY=sk-ant-...

# WebSocket 서버 (개발: localhost, 프로덕션: 별도 서버 URL)
NEXT_PUBLIC_WS_URL=ws://localhost:1234
```

> **참고**: Supabase와 API 키 없이도 기본 동작합니다. localStorage로 임시 저장됩니다.

### 3. Supabase 스키마 적용 (선택)

1. [Supabase Dashboard](https://supabase.com) 접속
2. SQL Editor → `supabase-schema.sql` 내용 붙여넣기 실행

### 4. 개발 서버 실행

```bash
# Next.js + y-websocket 동시 실행
npm run dev
```

- Next.js: http://localhost:3000
- WebSocket: ws://localhost:1234

---

## 아키텍처

```
┌─────────────────────────────────────────┐
│  Browser (Client)                        │
│                                          │
│  ┌─────────────┐  ┌──────────────────┐  │
│  │  Tiptap     │  │  AI Chat Panel   │  │
│  │  Editor     │  │  (Claude API)    │  │
│  └──────┬──────┘  └────────┬─────────┘  │
│         │                  │            │
│         │ Yjs CRDT         │ SSE Stream │
│         ▼                  ▼            │
└─────────────────────────────────────────┘
         │                  │
         ▼                  ▼
┌────────────────┐  ┌──────────────────┐
│  y-websocket   │  │  Next.js API     │
│  :1234         │  │  /api/chat       │
│  (Room = WS ID)│  │  (Anthropic SDK) │
└────────────────┘  └──────────────────┘
         │
         ▼
┌────────────────┐
│   Supabase     │
│   (PostgreSQL) │
│   자동 저장    │
└────────────────┘
```

---

## 폴더 구조

```
cowork-mvp/
├── app/
│   ├── api/
│   │   ├── chat/route.ts          # Claude API 스트리밍
│   │   └── workspace/route.ts     # 워크스페이스 CRUD
│   ├── workspace/[id]/page.tsx    # 메인 워크스페이스 페이지
│   ├── page.tsx                   # 홈 (생성/참여)
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── editor/
│   │   ├── DocumentTab.tsx        # Tiptap + Yjs 에디터
│   │   └── EditorToolbar.tsx      # 에디터 툴바
│   ├── layout/
│   │   ├── TopBar.tsx             # 상단 바 + 접속자 아바타
│   │   ├── TabNav.tsx             # 탭 네비게이션
│   │   └── PlaceholderTab.tsx     # 준비 중 탭
│   └── ai/
│       └── AIChatPanel.tsx        # AI 채팅 패널
├── lib/
│   └── supabase.ts                # Supabase 클라이언트
├── server/
│   └── ws-server.js               # y-websocket 서버
├── types/
│   └── index.ts                   # 공통 타입
└── supabase-schema.sql            # DB 스키마
```

---

## 사용법

### 워크스페이스 생성
1. 홈 화면에서 이름 입력 후 "시작하기"
2. 워크스페이스 자동 생성 + 이동

### 팀원 초대
- 상단 "초대하기" 버튼 클릭 → URL 복사
- 팀원이 URL 접속 시 자동으로 같은 워크스페이스 진입
- 실시간 접속자 아바타가 상단에 표시됨

### 실시간 협업 (문서 탭)
- 여러 사람이 동시 편집 가능
- 다른 사람의 커서가 이름과 색상으로 표시됨
- 변경사항은 2초 후 자동 저장

### AI 어시스턴트
- 우측 패널에서 Claude와 대화
- "문서 컨텍스트 참고" 토글로 현재 문서 기반 답변 가능
- 빠른 프롬프트 버튼 제공

---

## 향후 로드맵

- [ ] 데이터 탭 (스프레드시트)
- [ ] 프로젝트 보드 (칸반)
- [ ] 브레인스토밍 (화이트보드)
- [ ] 유저 인증 (Supabase Auth)
- [ ] 권한 관리 (뷰어/에디터)
- [ ] 댓글/리액션
- [ ] 다중 AI 에이전트
- [ ] Railway/Fly.io WebSocket 서버 배포
