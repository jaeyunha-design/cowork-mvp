-- =====================================================
-- CoWork MVP - Supabase Schema
-- Supabase SQL Editor에서 실행하세요
-- =====================================================

-- 1. workspaces 테이블
CREATE TABLE IF NOT EXISTS workspaces (
  id           TEXT PRIMARY KEY,
  name         TEXT NOT NULL,
  invite_code  TEXT UNIQUE NOT NULL,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- 2. documents 테이블
CREATE TABLE IF NOT EXISTS documents (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id  TEXT NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  content       TEXT,
  updated_at    TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(workspace_id) -- 워크스페이스당 문서 1개 (MVP)
);

-- 3. RLS (Row Level Security) 활성화
ALTER TABLE workspaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

-- MVP: 모든 접근 허용 (추후 인증 추가 시 수정)
CREATE POLICY "Allow all on workspaces" ON workspaces FOR ALL USING (true);
CREATE POLICY "Allow all on documents"  ON documents  FOR ALL USING (true);

-- 4. 자동 updated_at 업데이트 함수
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_documents_updated_at
  BEFORE UPDATE ON documents
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- 5. 인덱스
CREATE INDEX IF NOT EXISTS idx_documents_workspace_id ON documents(workspace_id);
CREATE INDEX IF NOT EXISTS idx_workspaces_invite_code ON workspaces(invite_code);
