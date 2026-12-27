import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { Action, Accordion, Subhead, Checks, Glyph } from '../components/Design'
import {
  partnerSteps,
  partnerBenefits,
  partnerTargets,
  partnerAssignment,
  partnerEvaluation,
  partnerRules,
  partnerFaq,
} from '../content/partnersContent'
import { usePageMeta } from '../lib/usePageMeta'
const action = '/apply?applicantType=partner&source=partners'
export function PartnersPage() {
  usePageMeta({
    title: '시공 파트너 모집 | 원상태로',
    description: '철거·원상복구, 외부 시설물, 폐기물 처리 파트너 지원과 등록 절차를 안내합니다.',
  })
  const more = [
    ['모집 대상', partnerTargets.items],
    ['지원부터 약정까지', partnerSteps.steps.map((step) => step.title + ' · ' + step.description)],
    ['현장 배정 방식', partnerAssignment.order.map((step) => step.title + ' · ' + step.text)],
    ['평가 기준', partnerEvaluation.items.map((item) => item.title + ' · ' + item.text)],
    ['시공 파트너 운영 규칙', partnerRules.items],
  ] as const
  return (
    <div className="ws">
      <Header />
      <main id="main">
        <Subhead
          tag="시공 파트너 모집"
          image="crew"
          title={
            <>
              일할 범위가 분명한 현장,
              <br />
              함께할 시공팀을 찾습니다.
            </>
          }
          description="철거, 원상복구, 외부 시설물, 폐기물 처리 분야의 파트너를 모집합니다."
        />
        <div className="wrap">
          <section className="compare">
            <article>
              <h3>현장에 들어가기 전에</h3>
              <Checks
                items={[
                  '등록비·광고비·견적 참여비 없이 지원',
                  '지역과 공종, 일정을 맞춰 현장 연결',
                  '합의한 범위와 수량을 토대로 견적 작성',
                  '변경 작업은 사전 승인, 검수 후 약정일 정산',
                ]}
              />
            </article>
            <article>
              <h3>등록을 위해 확인하는 자료</h3>
              <Checks
                items={[
                  '사업자 정보와 공종별 면허·자격',
                  '가입한 보험과 보유 장비',
                  '주요 시공 사진과 경력',
                  '활동 지역과 팀 구성',
                ]}
              />
            </article>
          </section>
          <aside className="tip" id="partner-steps">
            <b>파트너 등록 절차</b>
            <p>
              지원서를 검토한 뒤 개별 연락을 드립니다. 관련 서류와 작업 이력을 확인하고 시범 현장을 거쳐
              등록합니다. 현장 배정은 지역과 수요에 따라 달라집니다.
            </p>
            <p>{partnerBenefits.feeNote}</p>
          </aside>
          <div className="actions central">
            <Action to={action} icon="write">
              파트너 지원하기
            </Action>
          </div>
          <div className="faqs partnerFaq">
            <div>
              <h2>등록과 운영 기준</h2>
              <p className="lead">약정 전에 확인할 사항을 모아두었습니다.</p>
            </div>
            <div>
              {more.map(([heading, list]) => (
                <details key={heading}>
                  <summary>
                    {heading}
                    <Glyph name="plus" size={22} />
                  </summary>
                  <div className="desc">
                    <Checks items={list} />
                  </div>
                </details>
              ))}
              <Accordion prefix="partner-faq" items={partnerFaq.items} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
