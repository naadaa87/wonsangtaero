import { Link } from 'react-router-dom'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { Action, Label, Subhead } from '../components/Design'
import { services } from '../content/design'
import { usePageMeta } from '../lib/usePageMeta'

export function ServicesPage() {
  usePageMeta({
    title: '서비스 안내 | 원상태로',
    description:
      '상가·사무실 원상복구, 인테리어 철거, 간판과 외부 시설물 철거, 폐기물 처리, 공실 정비를 한곳에서 알아보세요.',
  })
  const text = [
    '계약서와 입주 당시 사진을 대조해 작업 범위와 수량을 구체화합니다.',
    '남길 시설과 철거할 시설을 나눠 임대인과 함께 볼 수 있는 표로 정리합니다.',
    '이미 다른 업체에서 진행한 공사도 합의된 범위를 기준으로 살펴봅니다.',
    '공사 전후 사진, 세부내역과 비용 증빙을 정리합니다. 지원 여부와 금액은 보장하지 않습니다.',
  ]
  const plus = services[5]
  return (
    <div className="ws">
      <Header />
      <main id="main">
        <Subhead
          tag="서비스 안내"
          title="공간을 비우는 일, 필요한 만큼만."
          description="전체 원상복구부터 한 가지 작업까지 상황에 맞는 서비스를 선택하세요."
          image="plans"
        />
        <div className="wrap serviceList">
          {services.map((s, i) => (
            <Link
              className="serviceCard"
              key={s.slug}
              id={s.slug === 'plus' ? 'plus-overview' : s.slug}
              to={'/services/' + s.slug}
            >
              <img alt="" src={`/brand/wst/s${i}.webp`} />
              <div>
                <h3>{s.name}</h3>
                <p>{s.intro}</p>
                <b>자세히 보기</b>
              </div>
            </Link>
          ))}
        </div>
        <section className="wrap exclusions">
          <p>
            건물 전체 해체와 석면 해체·제거는 기본 작업 범위에서 제외합니다. 별도 확인이 필요한 경우 전문
            업체로 연결합니다.
          </p>
        </section>
        <section id="plus" className="block pale">
          <div className="wrap">
            <Label>플러스 서비스</Label>
            <h2>공사 전후, 따로 확인할 일이 있다면</h2>
            <div className="plusList">
              {plus.work.map((t, i) => (
                <article key={t}>
                  <h3>{t}</h3>
                  <p>{text[i]}</p>
                </article>
              ))}
            </div>
            <p className="note">{plus.tip}</p>
            <Action tone="dark" to="/apply?source=home_plus&service=plus">
              플러스 서비스 상담
            </Action>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
