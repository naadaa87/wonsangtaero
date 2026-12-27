-- 원상태로 접수 테이블 확장 (2026-12 플랫폼 개편)
--  · service_types : 고객이 고른 필요 서비스 (JSON 배열)
--  · partner_info  : 파트너 지원 정보 (JSON, applicant_type = 'partner' 일 때만)
--
-- 이 SQL을 실행하기 전에도 접수는 정상 동작합니다.
-- 컬럼이 없으면 접수 API가 같은 내용을 note 앞에 붙여 저장합니다.
-- (functions/api/consultations.ts 의 legacy 경로)
--
-- Cloudflare 대시보드 → D1 → wonsangtaero-db → Console 에 아래 두 줄을 붙여 넣고 실행하면 됩니다.

ALTER TABLE consultations ADD COLUMN service_types TEXT;
ALTER TABLE consultations ADD COLUMN partner_info TEXT;
