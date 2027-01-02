import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { ScrollManager } from './components/ScrollManager'
import { SeoManager } from './components/SeoManager'
import { RouteTracker } from './components/RouteTracker'
import { HomePage } from './pages/HomePage'
import { ServicesPage } from './pages/ServicesPage'
import { ServiceDetailPage } from './pages/ServiceDetailPage'
import { PartnersPage } from './pages/PartnersPage'
import { GuidePage } from './pages/GuidePage'
import { ArticlePage } from './pages/ArticlePage'
import { GlossaryPage } from './pages/GlossaryPage'
import { FaqPage } from './pages/FaqPage'
import { ApplyPage } from './pages/ApplyPage'
import { SupportPage } from './pages/SupportPage'
import { ApplyCompletePage } from './pages/ApplyCompletePage'
import { PrivacyPage } from './pages/PrivacyPage'
import { TermsPage } from './pages/TermsPage'
import { NotFoundPage } from './pages/NotFoundPage'

// 관리자 화면은 방문자에게 필요 없으므로 따로 불러옵니다
const AdminPage = lazy(() => import('./admin/AdminPage'))

/**
 * 메인 · 서비스(목록/상세) · 파트너 모집 · 퇴거 가이드(체크리스트/글) · 용어 사전 · FAQ ·
 * 지원금 안내 · 견적 신청(4단계)/완료 · 약관 2종 · 관리자 · 404
 */
export default function App() {
  return (
    <>
      <ScrollManager />
      <SeoManager />
      <RouteTracker />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/partners" element={<PartnersPage />} />
        <Route path="/guide" element={<GuidePage />} />
        <Route path="/guide/:slug" element={<ArticlePage />} />
        <Route path="/glossary" element={<GlossaryPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/apply" element={<ApplyPage />} />
        <Route path="/apply/complete" element={<ApplyCompletePage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route
          path="/admin"
          element={
            <Suspense fallback={null}>
              <AdminPage />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}
