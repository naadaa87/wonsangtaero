/**
 * D1 스키마 자동 보정.
 *
 * 운영자가 터미널이나 D1 콘솔에서 SQL 을 실행하지 않아도 되도록,
 * 통계·관리자 기능이 처음 호출될 때 필요한 테이블과 컬럼을 만듭니다.
 * (CREATE … IF NOT EXISTS 와 "없는 컬럼만 추가" 방식이라 여러 번 실행해도 안전합니다)
 */

/** consultations 테이블에 나중에 추가된 컬럼 */
const CONSULTATION_COLUMNS: Array<[name: string, ddl: string]> = [
  ['service_types', 'TEXT'],
  ['partner_info', 'TEXT'],
  ['status', "TEXT NOT NULL DEFAULT 'new'"],
  ['admin_memo', 'TEXT'],
  ['status_updated_at', 'TEXT'],
]

const CREATE_STATEMENTS = [
  // 방문 통계 이벤트 — 개인정보 없음 (IP·이름·연락처를 저장하지 않습니다)
  `CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ts INTEGER NOT NULL,
    day TEXT NOT NULL,
    type TEXT NOT NULL,
    path TEXT NOT NULL,
    visitor TEXT NOT NULL,
    session TEXT NOT NULL,
    is_entry INTEGER NOT NULL DEFAULT 0,
    channel TEXT NOT NULL DEFAULT 'direct',
    ref_host TEXT NOT NULL DEFAULT '',
    ref_engine TEXT,
    utm_source TEXT,
    utm_medium TEXT,
    utm_campaign TEXT,
    device TEXT NOT NULL DEFAULT 'desktop',
    label TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_events_day_type ON events(day, type)`,
  `CREATE INDEX IF NOT EXISTS idx_events_session ON events(session)`,
  // 관리자 로그인 시도 기록 (무차별 대입 차단용, IP 는 해시로만 저장)
  `CREATE TABLE IF NOT EXISTS admin_attempts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ts INTEGER NOT NULL,
    who TEXT NOT NULL,
    ok INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE INDEX IF NOT EXISTS idx_admin_attempts_ts ON admin_attempts(ts)`,
]

// 워커 인스턴스마다 한 번만 실행합니다
let ensured: Promise<void> | null = null

async function run(db: D1Database): Promise<void> {
  await db.batch(CREATE_STATEMENTS.map((sql) => db.prepare(sql)))

  const info = await db.prepare(`PRAGMA table_info(consultations)`).all<{ name: string }>()
  const existing = new Set((info.results ?? []).map((row) => row.name))
  // consultations 테이블 자체가 없으면(초기 설정 전) 컬럼 추가를 건너뜁니다
  if (existing.size === 0) return
  for (const [name, ddl] of CONSULTATION_COLUMNS) {
    if (existing.has(name)) continue
    try {
      await db.prepare(`ALTER TABLE consultations ADD COLUMN ${name} ${ddl}`).run()
    } catch (err) {
      // 다른 인스턴스가 동시에 추가한 경우(duplicate column)는 무시
      const message = err instanceof Error ? err.message : String(err)
      if (!/duplicate column/i.test(message)) throw err
    }
  }
}

export function ensureSchema(db: D1Database): Promise<void> {
  if (!ensured) {
    ensured = run(db).catch((err) => {
      ensured = null // 다음 요청에서 다시 시도
      throw err
    })
  }
  return ensured
}
