-- 원상태로 상담 접수 테이블 (D1)
-- 원칙 (지시서 8.7):
--  · 주소는 시·군·구까지만 저장합니다.
--  · 원본 IP·User-Agent는 저장하지 않습니다.
--  · 개인정보 동의 시각과 약관 버전을 함께 저장합니다.
--  · 보유기간이 확정되면 만료 상담을 삭제하는 운영 절차를 별도로 문서화합니다.

CREATE TABLE IF NOT EXISTS consultations (
  id TEXT PRIMARY KEY,                    -- 접수번호 (예: WSR-26-7K9P4D)
  applicant_type TEXT NOT NULL,           -- tenant | landlord | manager | franchise | partner | etc
  space_type TEXT NOT NULL,               -- restaurant | cafe | office | clinic_beauty | education | retail | etc
  region_sido TEXT NOT NULL,
  region_sigungu TEXT NOT NULL,
  area_range TEXT NOT NULL,               -- under_20 | 20_50 | 51_100 | 101_150 | over_150 | unknown
  exit_date TEXT,                         -- YYYY-MM-DD, 미정이면 NULL
  stage TEXT NOT NULL,
  concerns TEXT NOT NULL,                 -- JSON 배열
  materials TEXT NOT NULL,                -- JSON 배열
  contact_name TEXT NOT NULL,
  contact_phone TEXT NOT NULL,            -- 숫자만
  contact_email TEXT,
  contact_method TEXT NOT NULL,
  contact_time TEXT NOT NULL,
  note TEXT,
  privacy_consent INTEGER NOT NULL,       -- 1 고정 (필수 동의)
  privacy_consented_at TEXT NOT NULL,     -- ISO 8601
  marketing_consent INTEGER NOT NULL DEFAULT 0,
  marketing_consented_at TEXT,
  policy_version TEXT NOT NULL,           -- 동의 당시 약관·방침 버전
  source TEXT NOT NULL,                   -- 유입 CTA 위치
  created_at TEXT NOT NULL,               -- ISO 8601 (UTC)
  created_ts INTEGER NOT NULL             -- unix seconds (중복 접수 확인용)
);

CREATE INDEX IF NOT EXISTS idx_consultations_created_ts ON consultations (created_ts);
CREATE INDEX IF NOT EXISTS idx_consultations_phone_ts ON consultations (contact_phone, created_ts);
