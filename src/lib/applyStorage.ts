/**
 * 상담 폼의 비민감 진행상태를 sessionStorage에 보관합니다. (지시서 2.4·5.1)
 * - 뒤로가기·새로고침 시 1~3단계 선택값을 유지하기 위한 용도입니다.
 * - 이름·전화·이메일·상호·자유서술(note)은 민감정보로 보고 절대 저장하지 않습니다.
 */

const KEY = 'wsr-apply-draft-v2'

export interface ApplyDraft {
  step?: number
  applicantType?: string
  serviceTypes?: string[]
  spaceType?: string
  sido?: string
  sigungu?: string
  areaRange?: string
  exitDate?: string
  stage?: string
  concerns?: string[]
  materials?: string[]
  // 파트너 지원 (상호·연락처는 저장하지 않습니다)
  trades?: string[]
  teamSize?: string
  bizType?: string
  license?: string
  experience?: string
  insurances?: string[]
  source?: string
}

export function loadDraft(): ApplyDraft {
  try {
    const raw = sessionStorage.getItem(KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as unknown
    return typeof parsed === 'object' && parsed !== null ? (parsed as ApplyDraft) : {}
  } catch {
    return {}
  }
}

export function saveDraft(draft: ApplyDraft) {
  try {
    // 방어적으로 허용된 키만 저장 (연락처·note가 섞여 들어오는 실수 차단)
    const safe: ApplyDraft = {
      step: draft.step,
      applicantType: draft.applicantType,
      serviceTypes: draft.serviceTypes,
      spaceType: draft.spaceType,
      sido: draft.sido,
      sigungu: draft.sigungu,
      areaRange: draft.areaRange,
      exitDate: draft.exitDate,
      stage: draft.stage,
      concerns: draft.concerns,
      materials: draft.materials,
      trades: draft.trades,
      teamSize: draft.teamSize,
      bizType: draft.bizType,
      license: draft.license,
      experience: draft.experience,
      insurances: draft.insurances,
      source: draft.source,
    }
    sessionStorage.setItem(KEY, JSON.stringify(safe))
  } catch {
    /* 저장 불가 환경(사파리 프라이빗 등)에서는 조용히 무시 */
  }
}

export function clearDraft() {
  try {
    sessionStorage.removeItem(KEY)
  } catch {
    /* noop */
  }
}
