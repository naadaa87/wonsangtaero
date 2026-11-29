import { Routes, Route } from 'react-router-dom'
import { ScrollManager } from './components/ScrollManager'
import { HomePage } from './pages/HomePage'
import { ApplyPage } from './pages/ApplyPage'
import { SupportPage } from './pages/SupportPage'
import { ApplyCompletePage } from './pages/ApplyCompletePage'
import { PrivacyPage } from './pages/PrivacyPage'
import { TermsPage } from './pages/TermsPage'
import { NotFoundPage } from './pages/NotFoundPage'

/** 지시서 2.1의 6개 경로 + 지원금 안내(/support). */
export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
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
