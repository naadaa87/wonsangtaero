import { Routes, Route } from 'react-router-dom'
import { ScrollManager } from './components/ScrollManager'
import { HomePage } from './pages/HomePage'
import { ServicesPage } from './pages/ServicesPage'
import { ServiceDetailPage } from './pages/ServiceDetailPage'
import { PartnersPage } from './pages/PartnersPage'
import { GuidePage } from './pages/GuidePage'
import { ApplyPage } from './pages/ApplyPage'
import { SupportPage } from './pages/SupportPage'
import { ApplyCompletePage } from './pages/ApplyCompletePage'
import { PrivacyPage } from './pages/PrivacyPage'
import { TermsPage } from './pages/TermsPage'
import { NotFoundPage } from './pages/NotFoundPage'

/**
 * 메인 · 서비스(목록/상세) · 파트너 모집 · 퇴거 가이드 · 지원금 안내 ·
 * 견적 신청(4단계)/완료 · 약관 2종 · 404
 */
export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/partners" element={<PartnersPage />} />
        <Route path="/guide" element={<GuidePage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/apply" element={<ApplyPage />} />
        <Route path="/apply/complete" element={<ApplyCompletePage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}
