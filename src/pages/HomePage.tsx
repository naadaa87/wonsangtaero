import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { Action, Accordion, Glyph, Label } from '../components/Design'
import { faq } from '../content/siteContent'
import { slides, services, scopeItems, stages } from '../content/design'
import { articles } from '../content/articles'
import { ArticleCards } from '../components/Content'
import { track } from '../lib/analytics'

function Hero() {
  const [index, setIndex] = useState(0)
  const first = useRef<{ x: number; y: number } | null>(null)
  const slide = slides[index]
  function turn(dir: number) {
    setIndex((i) => (i + dir + slides.length) % slides.length)
  }
  return (
    <section
      className="hero"
      aria-roledescription="슬라이드"
      aria-label="원상태로 서비스 소개"
      onTouchStart={(e) => {
        const t = e.touches[0]
        first.current = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null
      }}
      onTouchEnd={(e) => {
        if (!first.current) return
        const x = e.changedTouches[0].clientX - first.current.x,
          y = e.changedTouches[0].clientY - first.current.y
        if (Math.abs(x) > 65 && Math.abs(x) > Math.abs(y) * 1.8) turn(x < 0 ? 1 : -1)
        first.current = null
      }}
    >
      <div id="slide" aria-live="polite">
        <img
          key={slide.image}
          className={`scene scene${index}`}
          src={`/brand/wst/${slide.image}.webp`}
          fetchPriority="high"
          alt=""
        />
        <div className="wrap heroInner">
          <div className="caption" key={index}>
            <Label>{slide.tag}</Label>
            <h1 id="hero-title">
              {slide.top}
              <br />
              {slide.before}
              <em>{slide.em}</em>
              {slide.after}
            </h1>
            <p>
              {slide.intro}
              <br />
              {slide.sub}
            </p>
            <div className="actions">
              <Action to={slide.to} icon={index ? 'file' : 'write'}>
                {slide.cta}
              </Action>
              <Action tone="clear" to={slide.link}>
                {slide.secondary}
              </Action>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap controls">
        <button aria-label="이전 슬라이드" onClick={() => turn(-1)}>
          <Glyph name="left" size={18} />
        </button>
        <button aria-label="다음 슬라이드" onClick={() => turn(1)}>
          <Glyph name="right" size={18} />
        </button>
        <span id="count">0{index + 1}</span>
        <div className="track">
          <i style={{ width: ((index + 1) / slides.length) * 100 + '%' }} />
        </div>
        <span className="total">0{slides.length}</span>
      </div>
    </section>
  )
}
function Scope() {
  const [scope, setScopeIndex] = useState(0)
  const item = scopeItems[scope]
  function setScope(index: number) {
    setScopeIndex(index)
    track('content_action', { name: 'scope_example' })
  }
  return (
    <section id="scope" className="block pale">
      <div className="wrap">
        <Label>원상복구 범위확인서</Label>
        <h2>어디까지 철거해야 할까요?</h2>
        <p className="lead">
          사진 속 표시를 눌러 철거할 곳과 남길 곳을 어떻게 구분하는지 확인해 보세요.
        </p>
        <div className="scopeGrid">
          <div className="photo">
            <img
              loading="lazy"
              width="1586"
              height="992"
              src="/brand/wst/scope.webp"
              alt="목재 카운터, 조명, 타일 바닥과 유리 칸막이가 있는 상가 예시"
            />
            {scopeItems.map(({ label, x, y }, i) => (
              <button
                key={label}
                style={{ left: x + '%', top: y + '%' }}
                onClick={() => setScope(i)}
                aria-label={label + ' 범위 보기'}
                aria-pressed={scope === i}
              >
                <Glyph name="plus" size={18} />
              </button>
            ))}
          </div>
          <div className="sheet">
            <div className="scopeBtns">
              {scopeItems.map(({ label }, i) => (
                <button key={label} aria-pressed={scope === i} onClick={() => setScope(i)}>
                  {label}
                </button>
              ))}
            </div>
            <div aria-live="polite" id="sheet">
              <div className="sheetTop">
                <b>
                  <Glyph name="file" size={19} />
                  범위확인서
                </b>
                <small>상업공간 예시</small>
              </div>
              <div className="sheetTitle">
                <mark>{item.status}</mark>
                {item.label}
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="criterion">
                <b>확인 기준</b>
                <p>{item.criteria}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
function Process() {
  return (
    <section className="block wrap" id="process">
      <div className="processGrid">
        <div>
          <Label>진행 절차</Label>
          <h2>
            첫 상담부터
            <br />
            인수 확인까지.
          </h2>
          <p className="lead">
            각 단계에서 확인할 내용과
            <br />
            받으실 자료를 살펴보세요.
          </p>
          <img
            className="procPhoto"
            src="/brand/wst/plans.webp"
            alt="도면을 검토하는 현장 담당자"
            loading="lazy"
          />
        </div>
        <div className="steps">
          {stages.map((s, i) => (
            <details key={s.label} name="stages" open={i === 0 || undefined}>
              <summary>
                <span>0{i + 1}</span>
                {s.label}
                <Glyph name="plus" size={22} />
              </summary>
              <div className="desc">
                <p>{s.description}</p>
                <b>
                  <Glyph name="file" size={18} />
                  {s.file}
                </b>
                {i === 2 && (
                  <Link className="under" to="/#scope">
                    범위확인서 예시 보기
                  </Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
const homeArticles = ['restoration-scope', 'demolition-cost-factors', 'subsidy-before-demolition']

export function HomePage() {
  return (
    <div className="ws">
      <Header />
      <main id="main">
        <Hero />
        <nav id="services" className="wrap shortcuts" aria-label="서비스 바로가기">
          {services.map((service, i) => (
            <Link
              key={service.slug}
              to={service.slug === 'plus' ? '/services#plus' : '/services/' + service.slug}
              aria-label={service.name}
            >
              <img alt="" width="106" height="106" src={`/brand/wst/s${i}.webp`} />
              <b>{service.label}</b>
            </Link>
          ))}
        </nav>
        <Scope />
        <Process />
        <section className="resources">
          <div className="wrap split">
            <article>
              <Label>폐업 지원금</Label>
              <h3>
                철거 일정을 잡기 전에
                <br />
                지원 공고부터 확인하세요.
              </h3>
              <Action tone="sm dark" to="/support">
                준비 서류 확인
              </Action>
            </article>
            <article>
              <Label>퇴거 가이드</Label>
              <h3>
                입주 사진부터 열쇠 반납까지,
                <br />
                퇴거 준비는 어디까지 하셨나요?
              </h3>
              <Action tone="sm" to="/guide">
                체크리스트 열기
              </Action>
            </article>
          </div>
        </section>
        <section className="wrap block" id="guide-posts">
          <Label>퇴거 가이드</Label>
          <h2>퇴거를 준비하며 가장 많이 묻는 것들</h2>
          <p className="lead">범위와 비용, 지원금까지 질문별로 정리했습니다.</p>
          <ArticleCards items={articles.filter((a) => homeArticles.includes(a.slug))} />
          <p className="moreLinks">
            <Link className="under" to="/guide#articles">
              가이드 글 전체 보기
            </Link>
            <Link className="under" to="/glossary">
              용어 사전
            </Link>
          </p>
        </section>
        <section className="wrap block" id="faq">
          <div className="faqs">
            <div>
              <Label>FAQ</Label>
              <h2>자주 묻는 질문</h2>
              <p className="lead">더 궁금한 점이 있으신가요?</p>
              <Action tone="dark sm" icon="chat" to="/apply?source=final">
                무료 상담 신청
              </Action>
              <div id="audience" className="audienceLinks">
                <Link to="/faq">질문 전체 보기</Link>
                <Link to="/apply?applicantType=landlord&source=audience">임대인·공실 정비 문의</Link>
                <Link to="/apply?applicantType=franchise&source=audience">다점포·본사 문의</Link>
              </div>
            </div>
            <Accordion items={faq.items} />
          </div>
        </section>
        <section className="partnerBand">
          <div className="wrap">
            <Label>시공 파트너 모집</Label>
            <h2>
              범위가 정리된 현장에서
              <br />
              시공에 집중하세요.
            </h2>
            <Action tone="clear" to="/partners">
              파트너 모집 안내
            </Action>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
