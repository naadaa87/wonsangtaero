import { Link } from 'react-router-dom'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { notFoundPage } from '../content/siteContent'

export function NotFoundPage() {
  return (
    <div className="ws">
      <Header />
      <main id="main" className="notfound-main">
        <div>
          <p className="notfound-code" aria-hidden="true">
            {notFoundPage.code}
          </p>
          <h1>{notFoundPage.title}</h1>
          <p>{notFoundPage.description}</p>
          <div className="notfound-actions">
            <Link to="/" className="btn btn--primary">
              {notFoundPage.homeButton}
            </Link>
            <Link to="/apply?source=notfound" className="btn btn--secondary">
              {notFoundPage.applyButton}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
